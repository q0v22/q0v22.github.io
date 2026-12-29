export default function handler(req, res) {
  console.log("HIT:", req.method, req.url, req.body);
  
  const userObj = {
    user_id: 50001,
    user_id_str: "50001",
    userId: 50001,
    uid: "50001",
    id: 50001,
    name: "riko.ly",
    nickname: "riko.ly",
    nickName: "riko.ly",
    screen_name: "riko.ly",
    unique_id: "riko.ly",
    userName: "riko.ly",
    handle: "riko.ly",
    session_key: "dummysessionkey1234567890",
    sessionKey: "dummysessionkey1234567890",
    token: "dummysessionkey1234567890",
    access_token: "dummysessionkey1234567890",
    avatar_url: "https://github.io",
    avatarUrl: "https://github.io",
    user_verified: false,
    is_blocked: 0
  };

  res.setHeader('Content-Type', 'application/json');
  res.status(200).json({
    success: true,
    status_code: 0,
    error_code: 0,
    code: 0,
    message: "success",
    msg: "success",
    token: "dummysessionkey1234567890",
    session_key: "dummysessionkey1234567890",
    result: userObj,
    user: userObj,
    userInfo: userObj,
    data: userObj
  });
}
