import React from 'react'
import "./Profile.css"



const name = "Mario";
const date = new Date(2020, 6, 3);
const avatar = "https://m.media-amazon.com/images/I/71xjGTw0MJL._AC_UF1000,1000_QL80_.jpg";


export default function Profile() {

    const currentMonth = date.getMonth() < 10 ? "0" + date.getMonth() : date.getMonth();
    const currentDay = date.getDate() < 10 ? "0" + date.getDate() : date.getDate();
    return (
        <section className='section-container'>
            <img src={avatar} className='profile-img' alt='profile' />

            <h2 className='special' style={{ color: 'white', fontSize: '1em' }}>
                {name}
            </h2>
            <hr />

            <h2>
                {currentDay}/{currentMonth}/{date.getFullYear()}
            </h2>
        </section>
    )
}
