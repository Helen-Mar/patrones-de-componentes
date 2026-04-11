import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import '../styles/styles.css';
import { MyTextInput } from '../components';

export const RegisterFormikPage = () => {
    return (
        <div>
            <h1>Register Formik Page</h1>

            <Formik
                initialValues={{
                    name: '',
                    email: '',
                    password1: '',
                    password2: ''
                }}
                onSubmit={(values) => {
                    console.log(values);
                }}
                onReset={() => {
                    console.log('reset');
                }}
                validationSchema={Yup.object({
                    name: Yup.string()
                                .min(2, 'Must be 2 char or more')
                                .max(15, 'Must be 15 char or less')
                                .required('Required'),
                    email: Yup.string()
                                .required('Required')
                                .email('Invalid email address'),
                    password1: Yup.string()
                                .min(6, 'Min 6 letters')
                                .required('Required'),
                    password2: Yup.string()
                                .oneOf([Yup.ref('password1')], 'Passwords must match')
                                .required('Required'),
                    })
                }
            >
                {({handleReset}) => (
                    <Form>
                        <MyTextInput label="Name" name="name" placeholder='sanjisito' />
                        <MyTextInput label="Email" name="email" placeholder='sanjisito@gmail.com' />
                        <MyTextInput label="Password" name="password1" />
                        <MyTextInput label="Repeat password" name="password2" />
                        <button type='submit'>Submit</button>
                        <button type='button' onClick={handleReset}>Reset</button>
                    </Form>
                    )
                }
            </Formik>
        </div>
    )
}
