export default function handler(req, res) {
  res.setHeader('Content-Type', 'application/json');
  res.status(200).json({
    status_code: 0,
    error_code: 0,
    message: "success",
    data: {
      user_id: 50001,
      user_id_str: "50001",
      uid: "50001",
      name: "riko.ly",
      nickname: "riko.ly",
      screen_name: "riko.ly",
      unique_id: "riko.ly",
      session_key: "dummysessionkey1234567890",
      token: "dummysessionkey1234567890",
      avatar_url: "https://github.io",
      user_verified: false,
      is_blocked: 0
    },
    user: {
      uid: "50001",
      user_id: 50001,
      nickname: "riko.ly",
      unique_id: "riko.ly",
      session_key: "dummysessionkey1234567890"
    }
  });
}
