const express = require("express");
const otpRouter = express.Router();
const { otpController, otpResend} = require("../Controller/otpController");

otpRouter.post("/otpVerify", otpController);
otpRouter.post("/otpResend", otpResend);

module.exports = otpRouter