 const validateRegisterInputs = () => {
    let hasError = false;

    // const updatedRegisterFieldsAfterValidation = registerInputFields.map((field) => {
    // if (field.key === "email") {
    const emailError = validateEmail(registerInputFields.email.value);
    if (emailError) {
      hasError = true;
      setRegisterInputFields((prev) => ({
        ...prev,
        email: {
          ...prev.email,
          err: emailError,
        },
      }));
    }
    // return { ...field, err: emailError || "" };
    // }

    // if (field.key === "password") {
    const passwordError = validatePassword(registerInputFields.password.value);
    if (passwordError) {
      hasError = true;
      setRegisterInputFields((prev) => ({
        ...prev,
        password: {
          ...prev.password,
          err: passwordError,
        },
      }));
    }
    // return { ...field, err: passwordError || "" };

    return hasError;
  };