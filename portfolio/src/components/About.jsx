import React from 'react'

const About = () => {
  return (
    <>
       <h1 className='text-3xl font-bold mb-2'>About Me</h1>
       <p className='text-gray-400 mb-6'>
          Full Stack Developer - Experienced in API integration, performance optimization, production deployment, and building scalable, maintainable systems
       </p>

       <h2 className='text-xl font-semibold mb-4'>Skills</h2>

        <div className="grid grid-cols-2 gap-4">
        <SkillCard title="Programming Languages" skills="JAVA | PYTHON" />
        <SkillCard title="Front End" skills="HTML | CSS | JS | Tailwind | React.js" />
        <SkillCard title="Back End" skills="Node.js | Express.js" />
        <SkillCard title="Database" skills="MongoDB | SQL" />
      </div>
    </>
  )
}

function SkillCard({title, skills}) {
   return (
      <div className='bg-dark rounded-xl p-4 border border-gray-800'>
        <h3 className='font-semibold mb-2 text-[#facc15]'>{title}</h3>
        <p className='text-sm text-gray-400'>{skills}</p>
      </div>
   )
}

export default About;