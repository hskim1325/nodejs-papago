export const auth = (req, res, next) => {
  console.log(`pass`)
  /*
  const authHeader = req.headers.authorization
  if (!authHeader || authHeader !== `Bearer ${process.env.API_KEY}`) {
    return res.status(401).json({ error: 'Unauthorized' })
  }*/
  next()
}