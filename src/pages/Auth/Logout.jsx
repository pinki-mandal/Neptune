import React from 'react';
import { useAuthContext } from '../../contexts/AuthContext';
import { Link } from "react-router-dom";
import "./Auth.css";

export const Logout = () => {

    const { logoutHandler } = useAuthContext();
    return (
        <main className='logout-main-container'>
            <div className='logout-container'>
                <section className="logout-avatar-section">
                    <img src="./assets/girl.logo.webp" alt="avatar" className='logout-avatar' />
                    <section>
                        <h3>Pinki Mandal</h3>
                        <p>pinkimandal@gmail.com</p>
                    </section>
                </section>
                <Link to="/">
                    <button onClick={logoutHandler} className='logout-btn'>Logout</button>
                </Link>
            </div>
        </main >
    )
}
