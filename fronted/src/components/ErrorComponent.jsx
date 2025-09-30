import React from 'react';
import { Link } from 'react-router-dom';

const ErrorComponent = ({ status, error, message }) => {
    return (
        <div className="bg-dark min-vh-100 d-flex align-items-center justify-content-center p-4">
            <div className="error-card shadow-sm text-center">
                <h1 className="text-white fw-bold mb-3">
                    Hata {status || 'Bilinmeyen'}
                </h1>
                <h2 className="text-gray fw-semibold mb-4">
                    {error || 'Bir Şeyler Ters Gitti'}
                </h2>
                <p className="text-gray mb-4">
                    {message || 'Beklenmeyen bir hata oluştu. Lütfen daha sonra tekrar deneyin.'}
                </p>
                <Link
                    to="/"
                    className="btn-home rounded-pill"
                >
                    Ana Sayfa
                </Link>
            </div>
            <style jsx>{`
                /* Sinematik koyu tema */
                .bg-dark {
                    background-color: #121212 !important;
                    margin: 0;
                    padding: 0;
                }

                /* Hata kartı */
                .error-card {
                    background-color: #1e1e1e;
                    border: none;
                    border-radius: 12px;
                    padding: 2rem;
                    max-width: 32rem;
                    width: 100%;
                    transition: box-shadow 0.3s ease;
                }

                .error-card:hover {
                    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.4);
                }

                /* Gri metin */
                .text-gray {
                    color: #b0b0b0;
                    font-family: 'Roboto', sans-serif;
                }

                /* Ana Sayfa butonu */
                .btn-home {
                    display: inline-block;
                    background-color: #dc3545;
                    color: #fff;
                    font-weight: 600;
                    padding: 0.5rem 1.5rem;
                    font-size: 0.95rem;
                    font-family: 'Roboto', sans-serif;
                    text-decoration: none;
                    border: none;
                    transition: transform 0.2s ease, background-color 0.2s ease;
                }

                .btn-home:hover {
                    transform: scale(1.05);
                    background-color: #c82333;
                }

                /* Typography */
                h1 {
                    font-family: 'Poppins', sans-serif;
                    font-size: 2rem;
                }

                h2 {
                    font-family: 'Poppins', sans-serif;
                    font-size: 1.5rem;
                }

                p {
                    font-size: 0.95rem;
                }

                /* Responsive ayarlar */
                @media (max-width: 768px) {
                    .error-card {
                        padding: 1.5rem;
                        max-width: 90%;
                    }

                    h1 {
                        font-size: 1.8rem;
                    }

                    h2 {
                        font-size: 1.3rem;
                    }

                    p {
                        font-size: 0.9rem;
                    }

                    .btn-home {
                        padding: 0.4rem 1.2rem;
                        font-size: 0.9rem;
                    }
                }

                @media (max-width: 576px) {
                    .error-card {
                        padding: 1.2rem;
                        margin: 0 0.5rem;
                    }

                    h1 {
                        font-size: 1.5rem;
                    }

                    h2 {
                        font-size: 1.2rem;
                    }

                    p {
                        font-size: 0.85rem;
                    }

                    .btn-home {
                        padding: 0.4rem 1rem;
                        font-size: 0.85rem;
                    }
                }
            `}</style>
        </div>
    );
};

export default ErrorComponent;