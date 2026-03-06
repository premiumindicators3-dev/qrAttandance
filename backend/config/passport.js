const { Strategy, ExtractJwt } = require("passport-jwt");
const User = require("../models/User");

module.exports = function(passport){

const opts = {};

opts.jwtFromRequest = ExtractJwt.fromAuthHeaderAsBearerToken();
opts.secretOrKey = "secretkey";

passport.use(
  new Strategy(opts, async(jwt_payload, done)=>{

    try{

      const user = await User.findById(jwt_payload.id);

      if(user){
        return done(null,user);
      }else{
        return done(null,false);
      }

    }catch(err){
      return done(err,false);
    }

  })
);

};