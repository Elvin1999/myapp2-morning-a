import React from 'react';
import styled from "styled-components";

import "./Product.css";

export default function Product(props) {

    const price = props.product.price;
    const discount = props.product.hasDiscount ? props.product.discount : 0;

    const priceWithDiscount = price - (price * discount) / 100;

    const Section = styled.section`
        width:auto;
        margin:"10px";
        textAlign:"center";
        border:"2px solid gray"
    `;

    return (
        <Section>
            <section style={{ display: 'flex' }}>
                <section className='box'>
                    {
                        props.product.hasDiscount && (
                            <h3 className='discount'>Discount {props.product.discount}</h3>
                        )
                    }

                    <img style={{
                        width: 200,
                        height: 150,
                        border: props.product.hasDiscount ? "4px solid red" : "none"
                    }} src={props.product.avatar} />
                </section>


                <section>
                    <span>
                        <b>{props.no + 1}</b>
                    </span>

                    <h1>{props.product.name}</h1>
                    <h2>Price {props.product.price}$</h2>
                    <h2>
                        {
                            props.product.hasDiscount && (
                                <span>Discounted price {priceWithDiscount}$</span>
                            )
                        }
                    </h2>
                </section>
            </section>
        </Section>
    )
}
