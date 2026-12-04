// 배포 확인용: https://내도메인/api/health 를 브라우저로 열어보세요.
export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({
    ok: true,
    hasApiKey: Boolean(process.env.GEMINI_API_KEY),
    model: process.env.GEMINI_MODEL || 'gemini-3.7-flash',
    node: process.version,
  });
}
