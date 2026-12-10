<?php
/**
 * Plugin Name: Mini Marvels Order Notifications
 * Description: Sends a WhatsApp template notification to the store owner when WooCommerce receives a new order.
 * Version: 1.0.0
 * Author: Mini Marvels
 * Requires Plugins: woocommerce
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'woocommerce_new_order', 'mm_send_new_order_whatsapp_notification', 20, 1 );

/**
 * Send a WhatsApp Cloud API template notification to the configured store owner.
 *
 * Required wp-config.php constants:
 * MM_WA_ACCESS_TOKEN
 * MM_WA_PHONE_NUMBER_ID
 * MM_WA_RECIPIENT
 * MM_WA_API_VERSION
 *
 * Optional constants:
 * MM_WA_TEMPLATE_NAME (default: mini_marvels_new_order)
 * MM_WA_TEMPLATE_LANGUAGE (default: en_US)
 */
function mm_send_new_order_whatsapp_notification( $order_id ) {
	if ( ! function_exists( 'wc_get_order' ) ) {
		return;
	}

	$order = wc_get_order( $order_id );
	if ( ! $order || $order->get_meta( '_mm_wa_notification_sent' ) ) {
		return;
	}

	$required_constants = array(
		'MM_WA_ACCESS_TOKEN',
		'MM_WA_PHONE_NUMBER_ID',
		'MM_WA_RECIPIENT',
		'MM_WA_API_VERSION',
	);

	foreach ( $required_constants as $constant_name ) {
		if ( ! defined( $constant_name ) || '' === trim( (string) constant( $constant_name ) ) ) {
			mm_log_order_notification( 'WhatsApp notification skipped: missing configuration constant ' . $constant_name . '.', $order_id );
			return;
		}
	}

	$recipient = preg_replace( '/[^0-9]/', '', (string) MM_WA_RECIPIENT );
	$phone_number_id = preg_replace( '/[^0-9]/', '', (string) MM_WA_PHONE_NUMBER_ID );
	$api_version = trim( (string) MM_WA_API_VERSION, " \t\n\r\0\x0B/" );

	if ( '' === $recipient || '' === $phone_number_id || ! preg_match( '/^v[0-9]+\.[0-9]+$/', $api_version ) ) {
		mm_log_order_notification( 'WhatsApp notification skipped: invalid recipient, phone number ID, or API version.', $order_id );
		return;
	}

	$items = array();
	foreach ( $order->get_items() as $item ) {
		$items[] = $item->get_name() . ' x ' . $item->get_quantity();
	}
	$item_summary = implode( ', ', $items );
	if ( strlen( $item_summary ) > 900 ) {
		$item_summary = substr( $item_summary, 0, 897 ) . '...';
	}

	$address = $order->get_formatted_shipping_address();
	if ( ! $address ) {
		$address = $order->get_formatted_billing_address();
	}
	$address = trim( preg_replace( '/\s+/', ' ', wp_strip_all_tags( str_replace( array( '<br/>', '<br />', '<br>' ), ', ', $address ) ) ) );

	$template_name = defined( 'MM_WA_TEMPLATE_NAME' ) ? MM_WA_TEMPLATE_NAME : 'mini_marvels_new_order';
	$template_language = defined( 'MM_WA_TEMPLATE_LANGUAGE' ) ? MM_WA_TEMPLATE_LANGUAGE : 'en_US';

	$parameters = array(
		(string) $order->get_order_number(),
		trim( $order->get_billing_first_name() . ' ' . $order->get_billing_last_name() ),
		(string) $order->get_billing_phone(),
		wp_strip_all_tags( $order->get_formatted_order_total() ),
		$order->get_payment_method_title(),
		$item_summary ? $item_summary : 'Order items unavailable',
		$address ? $address : 'Address not provided',
	);

	$body_parameters = array();
	foreach ( $parameters as $parameter ) {
		$body_parameters[] = array(
			'type' => 'text',
			'text' => '' !== trim( (string) $parameter ) ? (string) $parameter : 'Not provided',
		);
	}

	$payload = array(
		'messaging_product' => 'whatsapp',
		'recipient_type'    => 'individual',
		'to'                => $recipient,
		'type'              => 'template',
		'template'          => array(
			'name'       => sanitize_text_field( $template_name ),
			'language'   => array( 'code' => sanitize_text_field( $template_language ) ),
			'components' => array(
				array(
					'type'       => 'body',
					'parameters' => $body_parameters,
				),
			),
		),
	);

	$response = wp_remote_post(
		'https://graph.facebook.com/' . $api_version . '/' . $phone_number_id . '/messages',
		array(
			'timeout'     => 10,
			'redirection' => 0,
			'blocking'    => true,
			'headers'     => array(
				'Authorization' => 'Bearer ' . MM_WA_ACCESS_TOKEN,
				'Content-Type'  => 'application/json',
			),
			'body'        => wp_json_encode( $payload ),
		)
	);

	if ( is_wp_error( $response ) ) {
		$order->update_meta_data( '_mm_wa_notification_error', sanitize_text_field( $response->get_error_message() ) );
		$order->save();
		mm_log_order_notification( 'WhatsApp API request failed: ' . $response->get_error_message(), $order_id );
		return;
	}

	$status_code = (int) wp_remote_retrieve_response_code( $response );
	$response_body = json_decode( wp_remote_retrieve_body( $response ), true );

	if ( $status_code < 200 || $status_code >= 300 || empty( $response_body['messages'][0]['id'] ) ) {
		$error_message = ! empty( $response_body['error']['message'] )
			? sanitize_text_field( $response_body['error']['message'] )
			: 'WhatsApp API returned HTTP ' . $status_code . '.';
		$order->update_meta_data( '_mm_wa_notification_error', $error_message );
		$order->save();
		mm_log_order_notification( 'WhatsApp API rejected the notification: ' . $error_message, $order_id );
		return;
	}

	$order->update_meta_data( '_mm_wa_notification_sent', current_time( 'mysql', true ) );
	$order->delete_meta_data( '_mm_wa_notification_error' );
	$order->save();

	mm_log_order_notification( 'WhatsApp order notification sent successfully.', $order_id );
}

/**
 * Write notification events to WooCommerce > Status > Logs.
 */
function mm_log_order_notification( $message, $order_id ) {
	if ( function_exists( 'wc_get_logger' ) ) {
		wc_get_logger()->info(
			$message,
			array(
				'source'   => 'mini-marvels-order-notifications',
				'order_id' => absint( $order_id ),
			)
		);
	}
}
