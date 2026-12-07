function StationeryDecor({ variant = "default", className = "" }) {
  const classes = ["stationery-decor", `stationery-decor--${variant}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} aria-hidden="true">
      <svg viewBox="0 0 420 320" fill="none" xmlns="http://www.w3.org/2000/svg" focusable="false">
        <path className="stationery-decor__trail" d="M22 224C75 161 115 255 175 207C220 170 234 108 302 114C341 117 358 145 397 115" stroke="#718D76" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="5 9" />

        <g className="stationery-decor__notebook">
          <path d="M52 139C94 124 137 129 179 151V271C137 249 94 246 52 263V139Z" fill="#FFFCF3" stroke="#667E69" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M179 151C222 128 264 127 307 141V265C264 249 222 250 179 271V151Z" fill="#F7F1E2" stroke="#667E69" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M179 151V271" stroke="#C9BFA8" strokeWidth="2" />
          <path d="M72 169C104 159 133 166 158 179M72 193C103 184 132 192 158 204M72 218C103 209 132 217 158 229" stroke="#C7D3C0" strokeWidth="2" strokeLinecap="round" />
          <path d="M198 176C229 160 258 160 287 171M198 201C229 187 258 187 287 196" stroke="#C7D3C0" strokeWidth="2" strokeLinecap="round" />
          <path d="M96 131V145M120 129V143M144 133V147" stroke="#B98E56" strokeWidth="3" strokeLinecap="round" />
        </g>

        <g className="stationery-decor__pencil stationery-decor__float-a" transform="translate(278 24) rotate(19 20 120)">
          <rect x="7" y="27" width="25" height="190" rx="6" fill="#E6B94F" stroke="#536A56" strokeWidth="2.4" />
          <path d="M7 45H32M7 201H32" stroke="#F8E7B5" strokeWidth="3" />
          <path d="M7 217L19.5 246L32 217H7Z" fill="#E9C9A0" stroke="#536A56" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M16 238L19.5 246L23 238" fill="#3C4C3F" />
          <rect x="7" y="14" width="25" height="15" rx="4" fill="#D78D78" stroke="#536A56" strokeWidth="2" />
          <path d="M12 15V26M19.5 15V26M27 15V26" stroke="#F8DDCE" strokeWidth="1.2" />
        </g>

        <g className="stationery-decor__marker stationery-decor__float-b" transform="translate(333 70) rotate(34 18 100)">
          <rect x="7" y="24" width="23" height="150" rx="8" fill="#8AA58A" stroke="#536A56" strokeWidth="2.3" />
          <rect x="7" y="24" width="23" height="22" rx="6" fill="#526B57" />
          <path d="M12 61V146" stroke="#C9D8C7" strokeWidth="3" strokeLinecap="round" />
          <path d="M7 174L18.5 196L30 174H7Z" fill="#DCE0C7" stroke="#536A56" strokeWidth="2.1" strokeLinejoin="round" />
        </g>

        <g className="stationery-decor__brush stationery-decor__float-c" transform="translate(30 25) rotate(-28 20 100)">
          <path d="M17 30C14 21 18 12 26 9C34 6 41 12 40 21L34 41L20 45L17 30Z" fill="#D58C72" stroke="#536A56" strokeWidth="2.2" />
          <path d="M20 43L34 39L46 176C47 190 40 204 30 210C20 203 13 190 15 176L20 43Z" fill="#D8B58B" stroke="#536A56" strokeWidth="2.2" />
          <path d="M18 67L38 62M20 88L40 84" stroke="#F7E7D1" strokeWidth="2" />
          <path d="M15 176C22 181 38 178 46 176" stroke="#536A56" strokeWidth="2" />
        </g>

        <path className="stationery-decor__paperclip" d="M345 244L378 210C390 198 408 216 396 228L360 264C344 280 320 257 336 241L373 205" stroke="#D58C72" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path className="stationery-decor__star" d="M85 65L92 81L109 84L96 95L99 112L85 103L70 112L74 95L61 84L78 81L85 65Z" fill="#F2D27A" stroke="#A9853E" strokeWidth="2" strokeLinejoin="round" />
        <path className="stationery-decor__small-star" d="M367 49L371 58L381 60L373 67L375 77L367 72L358 77L360 67L352 60L362 58L367 49Z" fill="#D58C72" stroke="#A56C59" strokeWidth="1.5" strokeLinejoin="round" />
        <path className="stationery-decor__loop" d="M18 94C3 70 26 53 42 68C54 80 44 100 29 100C19 100 14 91 20 84" stroke="#718D76" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export default StationeryDecor;
