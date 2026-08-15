import {Request, Response} from 'express';
import {authenticate} from "./db-data";




export function loginUser(req: Request, res: Response) {

  console.log("User login attempt ...");

  const {email, password} = req.body ?? {};

  if (!email || !password) {
    res.status(400).json({message: 'The email and password are required'});
    return;
  }

  const user = authenticate(email, password);

  if (user) {
    res.status(200).json({email: user.email,pictureUrl: user.pictureUrl});
  }
  else {
    res.status(403).json({message: 'Invalid email or password'});
  }

}
