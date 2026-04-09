import { useForm } from '../hooks/useForm';
import '../styles/styles.css';

export const RegisterPage = () => {
    const { formData, onChange, name, password, email, password2, resetForm, isValidEmail } = useForm({
        name: '',
        email: '',
        password: '',
        password2: '',
    });

    const onSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        console.log(formData);
    }

    return (
        <div>
            <h1>Register Page</h1>
            <form onSubmit={(e) => onSubmit(e)}>
                <input
                    name="name"
                    type="text"
                    placeholder="name" 
                    value={name}
                    onChange={onChange}
                    className={`${name.trim().length <= 0 && 'has-error'}`}
                />
                {name.trim().length <= 0 && <span>Este campo es necesario</span>}
                <input
                    name="email"
                    type="email"
                    placeholder="email" 
                    value={email}
                    onChange={onChange}
                    className={`${!isValidEmail(email) && 'has-error'}`}
                />
                {!isValidEmail(email) && <span>Este campo es necesario</span>}
                <input
                    name="password"
                    type="password"
                    placeholder="password" 
                    value={password}
                    onChange={onChange}
                />
                {password.trim().length <= 0 && <span>Este campo es necesario</span>}
                {password.trim().length < 6 && password.trim().length > 0 && <span>la contra debe tener 6 letras</span>}
                <input
                    name="password2"
                    type="password"
                    placeholder="repeat password" 
                    value={password2}
                    onChange={onChange}
                />
                {password2.trim().length <= 0 && <span>Este campo es necesario</span>}
                {password2.trim().length > 0 && password !== password2 && <span>las contras deben ser iguales</span>}
                <button type="submit">create</button>
                <button type="button" onClick={resetForm}>reset</button>
            </form>
        </div>
    )
}
