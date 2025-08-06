import './skullCss.css'

const Skeleton: React.FunctionComponent = () => {
    return (<>
        <div className='skeletonContainer'>
            <div className='headerContainer'>
                <span className='logo'>Logo</span>
                <div className='navContainer'>
                    <span className='linkButtons'>Home</span>
                    <span className='linkButtons'>About</span>
                    <span className='linkButtons'>Projects</span>
                    <span className='linkButtons'>Skills</span>
                    <span className='linkButtons'>Contact</span> </div>
            </div>
            <div className='mainContainer'>
                <div className='aboutMeContainer '>

                    <div className='profilePic'>
                        <img className='mePic' src="../src/assets/img/me.jpg" alt="" />
                        <div className='labelTemp'>identity</div>
                        <div>I am passionate about learning new technologies and continuously improving my skills. I enjoy tackling challenges and finding innovative solutions to complex problems. My goal is to create impactful software that enhances user experiences and drives business success.</div>
                    </div>
                    <div className='whoamiContainer'>
                        <div className='whoamiText '>Full-Stack Developer, computer science enthusiast👨‍💻, and a curious cat😺 ! Currently working as a Software Engineer, I contribute to a diverse set of interesting projects. I value teamwork-driven deliveries, clean code best practices, and agility in all my endeavors.
                            <div className="outer-circle">
                                <div className="inner-circle"></div>
                            </div>

                            I am passionate about learning new technologies and continuously improving my skills. I enjoy tackling challenges and finding innovative solutions to complex problems. My goal is to create impactful software that enhances user experiences and drives business success.</div>


                    </div>


                </div>

                <div className='experienceContainer containerBox'>

                    <div className='card'>capgemini
                        CAPGEMINI
                        SOFTWARE ENGINEER
                        2021 -  2022
                        MASHUP STUDIO
                        FULLSTACK DEVELOPER
                        Deliver quality software features while respecting acceptance criterias
                        and Definition of Done.
                        Work remotely with external Agile teams across the world (Europe,
                        India, USA).
                        Lead my team by providing constructive feedback and hands-on best
                        practices to acquire the skills and resilience needed to work effectively
                        domaine : aeronautics, space, defense and security.
                        domaine : digital signage,
                    </div>
                    <div className='card'>mashup
                        Create a single page application with React js and Express node js as a
                        proof of concept of a digital signage application.
                    </div>

                    <div>
                        <div>main responsibilities</div>
                        Delivering quality software features while respecting acceptance criterias and Definition of Done.
                        Unit testing with code coverage above 80% using SonarQube.
                        Migrate strategies like refactoring and replatforming legacy code into industrialized one🏭 .
                        Documenting features and impacful algorithmes for future team members📘.
                        Diagnose and resolve bugs 🐞.
                        Tech leading teams by providing support and constructive feedback .
                    </div>

                </div>
                <div className='expertise containerBox'>
                    <div>skills</div>
                    <div className='softHardSkillsContainer'>
                        <div className='softSkills'>soft skills</div>

                        <div className='hardSkills'>hard skills</div>
                    </div>

                    <div className='techs'>techs and languages</div>
                    <div>leveling up : devops ci cd security</div>

                </div>
                <div>to know more about me and contact me </div>
            </div>
            <div className='footerContainer'>
                footer
            </div>
        </div >

    </>)
}

export default Skeleton