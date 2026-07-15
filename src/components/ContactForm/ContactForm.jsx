import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { addContact } from "../../redux/contactsOps";
import styles from "./ContactForm.module.css";

const ContactSchema = Yup.object().shape({
  name: Yup.string()
    .min(3, "Çok kısa!")
    .max(50, "Çok uzun!")
    .required("Zorunlu alan"),
  number: Yup.string()
    .min(3, "Çok kısa!")
    .max(50, "Çok uzun!")
    .required("Zorunlu alan"),
});

export default function ContactForm() {
  const dispatch = useDispatch();

  const handleSubmit = (values, actions) => {
    dispatch(addContact(values));
    actions.resetForm();
  };

  return (
    <Formik
      initialValues={{ name: "", number: "" }}
      validationSchema={ContactSchema}
      onSubmit={handleSubmit}
    >
      <Form className={styles.form}>
        <div className={styles.fieldWrapper}>
          <label htmlFor="name">Name</label>
          <Field className={styles.input} type="text" name="name" id="name" />
          <ErrorMessage name="name" component="span" className={styles.error} />
        </div>

        <div className={styles.fieldWrapper}>
          <label htmlFor="number">Number</label>
          <Field
            className={styles.input}
            type="text"
            name="number"
            id="number"
          />
          <ErrorMessage
            name="number"
            component="span"
            className={styles.error}
          />
        </div>

        <button className={styles.btn} type="submit">
          Add Contact
        </button>
      </Form>
    </Formik>
  );
}
