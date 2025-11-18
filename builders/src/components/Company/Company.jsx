import React, { useState } from 'react'
import cover from '../../assets/1.jpg'
import './company.css'

const Company = () => {
    const [activeTab, setActiveTab] = useState('about');
    const [activeAccordion, setActiveAccordion] = useState(null);

    const toggleAccordion = (index) => {
        setActiveAccordion(activeAccordion === index ? null : index);
    };

    return (
        <div className='company'>
            <div className="company-hero">
                <div className="company-cover">
                    <img src={cover} alt="banner" />
                </div>
                <div className="company-hero-text">
                    <p className="company-intro">
                        Spectra Builders is one the worlds leading façade specialists, providing high quality architectural envelopes with a product range comprising bespoke panel systems, active and interactive intelligent façades with ventilation, single layer free form structures, all types of steel and glass systems, sun shading systems and metal cladding.
                    </p>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="company-tabs">
                <button
                    className={`company-tab ${activeTab === 'about' ? 'active' : ''}`}
                    onClick={() => setActiveTab('about')}
                >
                    About Us
                </button>
                <button
                    className={`company-tab ${activeTab === 'certification' ? 'active' : ''}`}
                    onClick={() => setActiveTab('certification')}
                >
                    Certification
                </button>
                <button
                    className={`company-tab ${activeTab === 'policies' ? 'active' : ''}`}
                    onClick={() => setActiveTab('policies')}
                >
                    Our Policies
                </button>
            </div>

            {/* Content Container */}
            <div className="company-content">
                {activeTab === 'about' && (
                    <>
                        {/* Services List */}
                        <ul className="company-services-list">
                            <li>Custom design engineering,</li>
                            <li>Testing,</li>
                            <li>Fabrication,</li>
                            <li>Installation and full life cycle maintenance of the envelop.</li>
                        </ul>

                        {/* Paragraphs */}
                        <p className="company-paragraph">
                            These processes are managed through custom designed ERP software which facilitates online monitoring and management at every stage. Systems link to the companies own, self designed CNC machines ensuring direct integration through all stages from design to manufacture.
                        </p>

                        {/* Highlighted Paragraph */}
                        <p className="company-paragraph highlighted">
                            The Company is committed to continuous development and innovation. Online feedback is gathered from each department thus involving all teams within the company in the design process in a fully multidisciplinary approach. The result is ongoing rethinking, reengineering and continuous design improvement and thus an exceptional knowledge bank. This level of continuous improvement and development is unique to Metal Yapı.
                        </p>

                        <p className="company-paragraph">
                            Metal Yapı's system design experience spans 50 years, with its visionary founder establishing the business in the late nineteen sixties in Turkey. Responding to the architectural trend for light glass and steel structures, and the Client's demand for single source responsibility both for the structure and the façade.
                        </p>

                        {/* Accordion Sections */}
                        <div className="company-accordion">
                            <div className={`company-accordion-item ${activeAccordion === 0 ? 'active' : ''}`}>
                                <div
                                    className="company-accordion-header"
                                    onClick={() => toggleAccordion(0)}
                                >
                                    <h3 className="company-accordion-title">Vision</h3>
                                    <svg
                                        className="company-accordion-icon"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                                <div className="company-accordion-content">
                                    <p className="company-accordion-text">
                                        Spectra Designs has raised the bar in the façade sector. For Spectra , it is no longer sufficient to produce the highest quality products or to use the best materials. Metal Yapı sets itself apart from competitors by combining these basic attributes with less tangible added value elements such as innovative design taking into account multiple viewpoints, anticipating the needs of the end users, speed and rapid response in all phases of the project and, above all a customer friendly approach to the client.

                                        Spectra Designs combines these elements of its operating model into its stated goal to be one of the best, not the biggest. Big enough to be well known around the world, yet small enough to be well managed. The most effective with its quality and service, the most efficient by reinforcing its own competitive power. How do we achieve this? By designing better, being faster in all activities, more responsive to inquiries, more flexible to change requests, providing better service, and being more innovative than competitors in striving to provide competitive solutions for valued clients.
                                    </p>
                                </div>
                            </div>

                            <div className={`company-accordion-item ${activeAccordion === 1 ? 'active' : ''}`}>
                                <div
                                    className="company-accordion-header"
                                    onClick={() => toggleAccordion(1)}
                                >
                                    <h3 className="company-accordion-title">Our Values</h3>
                                    <svg
                                        className="company-accordion-icon"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                                <div className="company-accordion-content">
                                    <p className="company-accordion-text">

                                        The success of Metal Yapı lies in its commitment to moral and cultural values;<br />


                                        *Ensuring gender equality and equal opportunities in all areas of employment and management<br />
                                        *Priority given to ethical values and fairness<br />
                                        *Providing a democratic and tolerable ambience within the company so that all personnel takes part in the management and control process<br />
                                        *Training and improving the abilities of the personnel<br />
                                        *Dedicated working habits of all the team<br />
                                        *Customer friendly oriented management<br />
                                        *Following and applying the latest art of technology<br />
                                        *Aligning ourselves with the leaders of the sector<br />
                                        *Transperancy with our client, suppliers and personnel<br />
                                        *Continuous improvement of quality and service<br />
                                    </p>
                                </div>
                            </div>
                        </div>
                    </>
                )}

                {activeTab === 'certification' && (
                    <div className="company-paragraph">
                        ##ISO Certifications:

                        ISO 9001: Quality Management System – ensures consistent quality and client satisfaction.

                        ISO 14001: Environmental Management System – promotes sustainable, eco-friendly practices.

                        ISO 45001: Occupational Health and Safety Management System – ensures worker safety and compliance with health regulations.

                       <br/> ##Project Management and Professional Certifications:

                        Project Management Professional (PMP): Validates project management expertise, highly valued in construction.

                        Certified Construction Manager (CCM): Recognizes expertise in managing large-scale construction projects.

                        Certified Associate Constructor (CAC/AC): Entry-level certification for those starting in construction management.

                        Certified Professional Constructor (CPC): Advanced certification for experienced professionals.

                        <br/>##Green Building and Sustainability Certifications:

                        LEED (Leadership in Energy and Environmental Design): Internationally recognized for sustainable, eco-friendly building standards.

                        Estidama Pearl Rating System: Used in the UAE for sustainable construction.

                        Dubai Green Building Regulations: Required for construction in Dubai.

                        <br/>##Other Important Certifications:

                        OSHA (Occupational Safety and Health Administration) Certifications: For health and safety compliance, particularly in US and international projects.

                        Construction Health and Safety Technician (CHST): Focus on construction site safety management.

                        Certified Quantity Surveyor (CQS), Certified Cost Engineer (CCE), and others depending on project requirements and region.
                    </div>
                )}

                {activeTab === 'policies' && (
                    <div className="company-paragraph">
                        Our philosophy is simple, deliver the best in everything we do. We help you build a beautiful home that matches your personality and lifestyle. We are dedicated to making every detail of your dream home a reality. Our team of engineers and architects are highly talented and experienced and enthusiastic about building the perfect home for you, which will be unique from other homes. We enhance the living experience of our clients by understanding and meeting their needs thus making, Best home builders in Dubai
                    </div>
                )}
            </div>
        </div>
    )
}

export default Company
