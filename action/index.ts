import jwt from 'jsonwebtoken'

export const tokenSign = async(email:string)=>{
    return await jwt.sign({email},process.env.SECRET as string,{expiresIn: 60 * 60 * 24 })
}
export const tokenVerify =async (token:string)=>{
    return await jwt.verify(token,process.env.SECRET as string)
}

export const generateSlug = (title: string) => {
  const randomCode = Math.floor(1000 + Math.random() * 9000); // 4 digit

  return (
    title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-") +
    "-" +
    randomCode
  );
};