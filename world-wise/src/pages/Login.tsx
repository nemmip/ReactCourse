import styles from "./Login.module.css"
import {useEffect, useState} from "react";
import PageNav from "../components/PageNav.tsx";
import { useAuth } from "../contexts/FakeAuthContext.tsx";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/Button.tsx";

const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("jack@example.com");
    const [password, setPassword] = useState("qwerty")
    const {login, isAuthenticated} = useAuth();

    const handleLogin = (e?: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        e?.preventDefault();
        if(email && password) {
            login(email, password);
        }
    }

    useEffect(() => {
        if (isAuthenticated) {
            navigate("/app", {replace: true});
        }
    }, [isAuthenticated]);

    return (
       <main className={styles.login}>
           <PageNav/>
           <form className={styles.form}>
               <div className={styles.row}>
                   <label htmlFor="email">Email address</label>
                   <input
                    type="email"
                   id="email"
                   onChange={(e) => setEmail(e.target.value)}
                   value={email}/>
               </div>

               <div className={styles.row}>
                   <label htmlFor="password">Password</label>
                   <input
                   type="password"
                   id="password"
                   onChange={(e) => setPassword(e.target.value)}
                   value={password}/>
               </div>

               <div>
                   <Button type="primary" onClick={handleLogin}>
                   Login</Button>
               </div>
           </form>
       </main>
    );
};

export default Login;