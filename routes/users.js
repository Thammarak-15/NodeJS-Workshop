var express = require('express');
var router = express.Router();
var userSchema = require('../models/user.model')

/* GET users listing. */
router.get('/',async function(req, res, next) {
  let user = await userSchema.find({})
  res.send(users);
});

router.post('/',async function(req, res, next) {
  
  let {name,age} = req.body 

  let user = new userSchema({
    name,
    age
  })

  await user.save()

  res.send("Insert success");
});

module.exports = router;
