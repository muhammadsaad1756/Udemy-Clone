import React, { useEffect, useState } from "react";

import Cover from "../comps/cover";
import countriesList from "./countries";
import NumericInput from "../comps/NumericInput";

function AccountPage(props) {
  const [view, setView] = useState("numview");
  const [loading, setLoading] = useState(false);
  const [mod, setMod] = useState("sendcode");
  const [dialCode, setDialCode] = useState("+92");
  const [phone, setPhone] = useState(null);
  const [verificationcode, setVerificationCode] = useState(null);

  useEffect(() => {
    if (!window.recaptchaverifier) {
      window.recaptchaverifier = new global.firebase.auth.RecaptchaVerifier(
        "__phonesigner__"
      );
      window.recaptchaverifier.render().then((wid) => {
        window.widgetID = wid;
      });
    }
  });

  const signin = () => {
    console.log("Send sms to " + dialCode + phone);
  };

  const verify = () => {};

  const verifyCodeView = () => {
    return (
      <div className="oauth-view oauth-view-verify rel">
        {loading == true && <Cover />}
        <h1 className="s40 otitle fontb">Verify Phone Number</h1>
        <h1 className="s18 oline fontn">
          Enter verification code sent to
          <span className="fontb">{dialCode + phone}</span>
        </h1>

        <NumericInput
          defaultValue={verificationcode}
          onChange={(e) => {
            setVerificationCode(e.target.value == "" ? null : e.target.value);
          }}
          placeholder="XXXXXX"
          className="iput s20 fontb"
        />

        <button
          onClick={() => {
            verify();
          }}
          className="button s20 fontb cfff"
        >
          Continue
        </button>
      </div>
    );
  };

  const sendCodeView = () => {
    return (
      <div className="oauth-view rel">
        {loading == true && <Cover />}
        <h1 className="s40 otitle fontb">Sign in</h1>
        <h1 className="s18 oline fontn">
          Enter your phone number and we will send one-time verification code.
        </h1>

        <select
          defaultValue={dialCode}
          onChange={(e) => {
            setDialCode(e.target.value == "" ? null : e.target.value);
          }}
          className="iput s20 fontb"
        >
          {countriesList.map((e) => {
            return (
              <option value={e.dial_code}>
                {e.name} ({e.dial_code})
              </option>
            );
          })}
        </select>

        <NumericInput
          defaultValue={phone}
          onChange={(e) => {
            setPhone(e.target.value == "" ? null : e.target.value);
          }}
          placeholder="0300 123 4567"
          className="iput s20 fontb"
        />

        <div className="__phonesigner__" id="__phonesigner__" />

        <button
          onClick={() => {
            signin();
          }}
          className="button s20 fontb cfff"
        >
          Continue
        </button>
      </div>
    );
  };

  return mod == "sendcode" ? sendCodeView() : verifyCodeView();
}

export default AccountPage;
