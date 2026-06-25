import React from 'react';

const Card = ({ children, className = '', strong = false }) => {
    return (
        <div className={`${strong ? 'glass-strong' : 'glass'} rounded-2xl p-6 shadow-elegant ${className}`}>
            {children}
        </div>
    );
};

export default Card;
