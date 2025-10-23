import React from 'react';
import './Card.css';

const Card = ({ title, value, subtitle, icon, color, trend }) => {
  return (
    <div className={`card ${color}`}>
      <div className="card-header">
        <h3>{title}</h3>
        {icon && <span className="card-icon">{icon}</span>}
      </div>
      <div className="card-body">
        <div className="card-value">{value}</div>
        {subtitle && <div className="card-subtitle">{subtitle}</div>}
        {trend && (
          <div className={`card-trend ${trend.direction}`}>
            {trend.direction === 'up' ? '↑' : '↓'} {trend.value}
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;
