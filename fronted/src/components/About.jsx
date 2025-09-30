import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './About.css';

const teamMembers = [
    { name: 'Fatih Furkan YILDIRIM', no: 'B221202065' },
    { name: 'ALper YILMAZ', no: 'B221202065' },
    { name: 'Nursima ÖRGEN', no: 'B221202065' },
    { name: 'Şiyar KARATAY', no: 'B221202065' },
    { name: 'Yüksel Mert KIRDAR', no: 'B221202065' },
];

const TeamCard = ({ name, phone }) => {
    return (
        <div className="card team-card">
            <div className="card-body text-center">
                <h5 className="card-title">{name}</h5>
                <p className="card-text">{phone}</p>
            </div>
        </div>
    );
};

const About = () => {
    return (
        <div className="about-container">
            <h1 className="text-center mb-5">Ekibimiz</h1>
            <div className="container-fluid px-0">
                <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4 justify-content-center">
                    {teamMembers.map((member, index) => (
                        <div key={index} className="col d-flex justify-content-center">
                            <TeamCard name={member.name} phone={member.no} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default About;