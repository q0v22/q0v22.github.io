export default function handler(req, res) {
  const url = req.url || "";
  console.log("HIT:", req.method, url);

  res.setHeader('Content-Type', 'application/json');

  // 1. Obsługa list produktów (maski, prezenty, monety) - musi zwracać tablicę!
  if (url.includes('/product/list')) {
    return res.status(200).json({
      success: true,
      code: 0,
      status_code: 0,
      message: "success",
      result: [],
      data: []
    });
  }

  // 2. Pełny model użytkownika dla /rest/passport/v2/login (Musical.ly 6.5.0)
  const fullUser = {
    userId: "50001",
    user_id: 50001,
    user_id_str: "50001",
    uid: "50001",
    id: 50001,
    userName: "riko.ly",
    username: "riko.ly",
    unique_id: "riko.ly",
    handle: "riko.ly",
    nickName: "riko.ly",
    nickname: "riko.ly",
    name: "riko.ly",
    screen_name: "riko.ly",
    token: "dummysessionkey1234567890",
    session_key: "dummysessionkey1234567890",
    sessionKey: "dummysessionkey1234567890",
    access_token: "dummysessionkey1234567890",
    avatarUrl: "https://github.io",
    avatar_url: "https://github.io",
    avatarThumb: "https://github.io",
    email: "riko@musical.ly",
    phone: "",
    countryCode: "PL",
    region: "PL",
    bio: "",
    signature: "",
    gender: 0,
    birthday: "2000-01-01",
    isNewUser: false,
    is_new_user: false,
    user_verified: false,
    verified: false,
    isPrivate: false,
    is_blocked: 0,
    status: 1,
    createTime: 1516665600000,
    updateTime: 1516665600000,
    followerCount: 100,
    followingCount: 10,
    videoCount: 4,
    heartCount: 500
  };

  // Zwracamy odpowiedź zgodną z /rest/passport/v2/login
  return res.status(200).json({
    success: true,
    code: 0,
    status_code: 0,
    error_code: 0,
    message: "success",
    msg: "success",
    token: "dummysessionkey1234567890",
    session_key: "dummysessionkey1234567890",
    userId: "50001",
    result: fullUser,
    user: fullUser,
    data: fullUser
  });
}
