import React from 'react';
import "./TermsAndCondition.css";

const TermsAndCondition = () => {
    return (
        <div className="cg-tac-page">
            <div className="cg-tach1">
                <div className="cg-term-con-bnner">
                    <h1>Terms & Conditions</h1>
                    {/* <p>Effective Date: May 3, 2025</p> */}
                </div>
            </div>
            <div className="cg-term-con-descri">
                <div className="cg-term-second-sec">
                    <h2>1. Acceptance of Terms</h2>
                    <p>
                        By using Career Gennie, you agree to these terms. Please read them carefully before accessing or using our services.
                    </p>

                    <h2>2. Use License</h2>
                    <p>
                        Career Gennie grants you a limited license to use our resume-building tools for personal, non-commercial purposes.
                    </p>

                    <h2>3. Prohibited Activities</h2>
                    <ul>
                        <li>Reproducing or reselling our templates without permission</li>
                        <li>Using the service for illegal or fraudulent purposes</li>
                        <li>Infringing on our intellectual property rights</li>
                    </ul>

                    <h2>4. Limitation of Liability</h2>
                    <p>
                        Career Gennie is not responsible for any damages resulting from your use of the platform, including lost opportunities or data.
                    </p>

                    <h2>5. Termination</h2>
                    <p>
                        We reserve the right to suspend or terminate your account for violations of these terms.
                    </p>

                    <h2>6. Contact Us</h2>
                    <p>For questions, contact: <a href="mailto:support@careergennie.com">support@careergennie.com</a></p>
                </div>
            </div>
        </div>
    );
};

export default TermsAndCondition;
