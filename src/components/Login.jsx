import { ErrorMessage, Field, Form, Formik } from "formik";
import { useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import * as Yup from "yup";


const Login = () => {

   const [captch,setCaptcha] = useState(null)

    const initialValues = {
      email: "",
      password: "",
    };
    
    const validationSchema = Yup.object({
      email: Yup.string().email("Invalid email").required("Email is required"),
    
      password: Yup.string().required("Password is required"),
    });
    
    const submitHandler = (values) => {
        if(!captch){
            alert("Please verify ReCaptcha")
            return
        }
      console.log(values);
    };
  return (
    <>
      <h1>Login</h1>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={submitHandler}
      >
        <Form>
          <div>
            <Field name="email" type="email" placeholder="Email" />
            <ErrorMessage name="email" component={"p"} className="error" />
          </div>
          <br />
          <div>
            <Field name="password" type="password" placeholder="Password" />
            <ErrorMessage name="password" component={"p"} className="error" />
          </div>

          <div>
            <ReCAPTCHA
              sitekey="6Le4DxAtAAAAAAu7cRSbLAVEkprukpc16ZaeDXBA"
              onChange={(token)=> setCaptcha(token)}
            />
          </div>

          <button type="submit">Submit</button>
        </Form>
      </Formik>
    </>
  );
};
export default Login;
