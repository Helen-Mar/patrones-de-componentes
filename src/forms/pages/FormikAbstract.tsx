import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import '../styles/styles.css';
import { MyCheckbox, MySelect, MyTextInput } from '../components'

export const FormikAbstract = () => {
    return (
        <div>
            <h1>Formik Abs</h1>

            <Formik
                initialValues={{
                    firstName: '',
                    lastName: '',
                    email: '',
                    terms: false,
                    jobType: '',
                }}
                onSubmit={(values) => {
                    console.log(values);
                }}
                validationSchema={Yup.object({
                    firstName: Yup.string()
                                .max(15, 'Must be 15 char or less')
                                .required("Required"),
                    lastName: Yup.string()
                                .max(15, 'Must be 15 char or less')
                                .required("Required"),
                    email: Yup.string()
                                .required("Required")
                                .email('Invalid email address'),
                    terms: Yup.boolean()
                                .oneOf([true], 'Must accept conditions'),
                    jobType: Yup.string()
                                .notOneOf(['it-jr'], 'Option not valid')
                                .required("Required"),
                    })
                }
            >
                {() => (
                    <Form>
                        <MyTextInput 
                            label='First Name' 
                            name="firstName" 
                            placeholder='sanjisito'
                        />

                        <MyTextInput 
                            label="Last Name"
                            name="lastName" 
                            placeholder='blackleg'
                        />

                        <MyTextInput 
                            label='Email Adress' 
                            name="email" 
                            type='email'
                            placeholder='sanjisito@gmail.com'
                        />

                        <MySelect name="jobType" as="select" label="Job Type">
                            <option value="">Pick something</option>
                            <option value="developer">Developer</option>
                            <option value="designer">Designer</option>
                            <option value="it-senior">IT Senior</option>
                            <option value="it-jr">IT Junior</option>
                        </MySelect>

                        <MyCheckbox label="Terms and conditions" name="terms" />

                        <button type='submit'>Submit</button>
                    </Form>
                    )
                }
            </Formik>
        </div>
    )
}
