const express = require("express");

const router = express.Router();

router.get("/", async (req, res) => {

  res.json({
    message: "Usuarios funcionando"
  });

});

module.exports = router;