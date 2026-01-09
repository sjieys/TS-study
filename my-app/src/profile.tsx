import React from 'react';
interface ButtonProps {
    label: string,
    color: string
}

const Button1 = ({ label, color }: ButtonProps) => {
    return (
        <button className={`btn btn-${color}`}>
            {label}
        </button>
    );
};

function Profile() {
    return 
}



const res = (a: number, b: number): number => {
    return a + b;
};