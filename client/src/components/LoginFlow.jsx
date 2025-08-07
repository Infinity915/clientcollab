import { useState } from 'react'
import { Card } from './ui/card.jsx'
import { Button } from './ui/button.jsx'
import { Input } from './ui/input.jsx'
import { Textarea } from './ui/textarea.jsx'
import { Badge } from './ui/badge.jsx'

export default function LoginFlow({ onComplete }) {
  const [currentStep, setCurrentStep] = useState('login')
  const [userData, setUserData] = useState({})
  const [collegeDomain, setCollegeDomain] = useState('')

  // Login step data
  const [collegeEmail, setCollegeEmail] = useState('')
  const [emailValid, setEmailValid] = useState(false)

  // LinkedIn data
  const [linkedinData, setLinkedinData] = useState(null)

  // Profile builder data
  const [profileData, setProfileData] = useState({
    fullName: '',
    collegeName: '',
    yearOfStudy: '',
    department: '',
    profilePic: null,
    skills: [],
    skillProofs: {},
    rolesOpenTo: [],
    goals: '',
    excitingTags: [],
    linkedinUrl: '',
    githubUrl: '',
    portfolioUrl: '',
    studentIdFile: null
  })

  // Available options
  const yearOptions = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'PG/Masters', 'PhD']
  const departmentOptions = [
    'Computer Science', 'Information Technology', 'Electronics', 'Mechanical', 
    'Civil', 'Electrical', 'Chemical', 'Biotechnology', 'MBA', 'Other'
  ]
  const skillOptions = [
    'React', 'Python', 'JavaScript', 'Node.js', 'Java', 'C++', 'HTML/CSS',
    'Figma', 'Adobe XD', 'Photoshop', 'UI/UX Design', 'Product Design',
    'Machine Learning', 'AI', 'Data Science', 'Backend Development',
    'Mobile Development', 'DevOps', 'Cloud Computing', 'Blockchain'
  ]
  const roleOptions = [
    'Frontend Developer', 'Backend Developer', 'Full Stack Developer',
    'UI/UX Designer', 'Product Manager', 'Data Scientist', 'DevOps Engineer',
    'Mobile Developer', 'ML Engineer', 'Researcher', 'Entrepreneur'
  ]
  const excitingTagsOptions = [
    'AI x Health', 'Startup x Campus', 'Social Impact', 'FinTech',
    'EdTech', 'Gaming', 'AR/VR', 'IoT', 'Sustainability', 'Open Source'
  ]

  const validateCollegeEmail = (email) => {
    const collegePattern = /^[^\s@]+@[^\s@]+\.(edu|ac\.in|edu\.in)$/i
    const isValid = collegePattern.test(email)
    setEmailValid(isValid)
    
    if (isValid) {
      const domain = email.split('@')[1]
      setCollegeDomain(domain)
      // Auto-detect college name from domain
      const collegeName = domain.split('.')[0].toUpperCase().replace(/[^A-Z]/g, ' ')
      setProfileData(prev => ({ ...prev, collegeName }))
    }
    return isValid
  }

  const handleCollegeEmailSubmit = () => {
    if (validateCollegeEmail(collegeEmail)) {
      setCurrentStep('linkedin')
    }
  }

  const handleLinkedInConnect = async () => {
    // Simulate LinkedIn API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const mockLinkedInData = {
      name: 'Demo Student',
      photo: null,
      headline: 'Computer Science Student at ' + profileData.collegeName
    }
    
    setLinkedinData(mockLinkedInData)
    setProfileData(prev => ({
      ...prev,
      fullName: mockLinkedInData.name
    }))
    
    setCurrentStep('step1')
  }

  const handleSkipLinkedIn = () => {
    setCurrentStep('step1')
  }

  const toggleSkill = (skill) => {
    setProfileData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }))
  }

  const toggleRole = (role) => {
    setProfileData(prev => ({
      ...prev,
      rolesOpenTo: prev.rolesOpenTo.includes(role)
        ? prev.rolesOpenTo.filter(r => r !== role)
        : [...prev.rolesOpenTo, role]
    }))
  }

  const toggleExcitingTag = (tag) => {
    setProfileData(prev => ({
      ...prev,
      excitingTags: prev.excitingTags.includes(tag)
        ? prev.excitingTags.filter(t => t !== tag)
        : [...prev.excitingTags, tag]
    }))
  }

  const handleFileUpload = (skillName, file) => {
    setProfileData(prev => ({
      ...prev,
      skillProofs: {
        ...prev.skillProofs,
        [skillName]: {
          ...prev.skillProofs[skillName],
          file
        }
      }
    }))
  }

  const handleSkillExplanation = (skillName, explanation) => {
    setProfileData(prev => ({
      ...prev,
      skillProofs: {
        ...prev.skillProofs,
        [skillName]: {
          ...prev.skillProofs[skillName],
          explanation
        }
      }
    }))
  }

  const completeProfile = () => {
    const completeUserData = {
      email: collegeEmail,
      collegeDomain,
      linkedinData,
      ...profileData,
      profileCompleted: true,
      badges: ['Core Looped ⭐']
    }
    
    setUserData(completeUserData)
    setCurrentStep('success')
  }

  const goToDashboard = () => {
    onComplete(userData)
  }

  // Render different steps
  if (currentStep === 'login') {
    return (
      <div className="flow-login-signup min-h-screen bg-gradient-to-br from-primary/5 via-background to-purple-500/5 flex items-center justify-center p-4">
        <Card className="frame-login-start w-full max-w-md p-8">
          <div className="text-center mb-8">
            <div className="logo-looped w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary to-purple-600 rounded-2xl flex items-center justify-center">
              <span className="text-white text-2xl font-bold">L</span>
            </div>
            <h1 className="title-welcome-msg text-3xl font-bold mb-2">Welcome to Looped 🚀</h1>
            <p className="text-muted-foreground">Connect, collaborate, and build amazing things together</p>
          </div>

          <div className="space-y-6">
            <div>
              <Input
                className="input-college-email"
                placeholder="Enter your college email (e.g. you@iitb.ac.in)"
                value={collegeEmail}
                onChange={(e) => {
                  setCollegeEmail(e.target.value)
                  validateCollegeEmail(e.target.value)
                }}
                onKeyDown={(e) => e.key === 'Enter' && emailValid && handleCollegeEmailSubmit()}
              />
              {collegeEmail && !emailValid && (
                <p className="text-destructive text-sm mt-1">Please enter a valid college email (.edu or .ac.in domain)</p>
              )}
              {emailValid && (
                <p className="text-green-600 text-sm mt-1">✓ Valid college email detected</p>
              )}
            </div>

            <Button 
              className="btn-signin w-full"
              onClick={handleCollegeEmailSubmit}
              disabled={!emailValid}
            >
              Sign In with College Email
            </Button>

            <p className="note-college-validation text-sm text-muted-foreground text-center">
              Only .edu or college domains allowed
            </p>
          </div>
        </Card>
      </div>
    )
  }

  if (currentStep === 'linkedin') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
        <Card className="frame-linkedin-connect w-full max-w-md p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center">
              <span className="text-white text-2xl">⚡</span>
            </div>
            <h2 className="title-linkedin-fetch text-2xl font-bold mb-2">Let's make it fast!</h2>
            <p className="text-subtext text-muted-foreground">
              We'll pull your name, profile pic, and headline from LinkedIn.
            </p>
          </div>

          <div className="space-y-4">
            <Button 
              className="btn-linkedin-auth w-full bg-blue-600 hover:bg-blue-700"
              onClick={handleLinkedInConnect}
            >
              <span className="mr-2">💼</span>
              Connect LinkedIn
            </Button>

            <Button 
              className="btn-skip w-full" 
              variant="outline"
              onClick={handleSkipLinkedIn}
            >
              Edit Manually
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  if (currentStep === 'step1') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
        <Card className="frame-profile-builder-step1 w-full max-w-2xl p-8">
          <div className="mb-8">
            <h2 className="title-step1 text-2xl font-bold mb-2">Step 1: Basic Info</h2>
            <div className="w-full bg-muted rounded-full h-2 mb-4">
              <div className="bg-primary h-2 rounded-full w-1/4"></div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block font-medium mb-2">Full Name</label>
              <Input
                className="input-full-name"
                value={profileData.fullName}
                onChange={(e) => setProfileData(prev => ({ ...prev, fullName: e.target.value }))}
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label className="block font-medium mb-2">College Name</label>
              <Input
                className="input-college-name"
                value={profileData.collegeName}
                disabled
                placeholder="Auto-filled from email domain"
              />
              <p className="text-sm text-muted-foreground mt-1">Detected from your email domain</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-medium mb-2">Year of Study</label>
                <select
                  className="dropdown-year-of-study w-full p-3 border border-border rounded-lg focus:ring-2 focus:ring-primary/20"
                  value={profileData.yearOfStudy}
                  onChange={(e) => setProfileData(prev => ({ ...prev, yearOfStudy: e.target.value }))}
                >
                  <option value="">Select year</option>
                  {yearOptions.map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-medium mb-2">Department</label>
                <select
                  className="dropdown-department w-full p-3 border border-border rounded-lg focus:ring-2 focus:ring-primary/20"
                  value={profileData.department}
                  onChange={(e) => setProfileData(prev => ({ ...prev, department: e.target.value }))}
                >
                  <option value="">Select department</option>
                  {departmentOptions.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block font-medium mb-2">Profile Picture</label>
              <div className="upload-profile-pic border-2 border-dashed border-border rounded-lg p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {profileData.fullName.charAt(0) || 'U'}
                </div>
                <Button variant="outline" size="sm">
                  📸 Upload Photo
                </Button>
                <p className="text-sm text-muted-foreground mt-2">JPG, PNG up to 5MB</p>
              </div>
            </div>

            <Button 
              className="btn-next-step w-full"
              onClick={() => setCurrentStep('step2')}
              disabled={!profileData.fullName || !profileData.yearOfStudy || !profileData.department}
            >
              Next →
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  if (currentStep === 'step2') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center p-4">
        <Card className="frame-profile-builder-step2 w-full max-w-4xl p-8">
          <div className="mb-8">
            <h2 className="title-step2 text-2xl font-bold mb-2">Step 2: Skills & Proof</h2>
            <div className="w-full bg-muted rounded-full h-2 mb-4">
              <div className="bg-primary h-2 rounded-full w-1/2"></div>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <label className="block font-medium mb-4">Select Your Skills</label>
              <div className="multi-select-skills flex flex-wrap gap-2 mb-4">
                {skillOptions.map(skill => (
                  <button
                    key={skill}
                    onClick={() => toggleSkill(skill)}
                    className={`px-4 py-2 rounded-lg border transition-all ${
                      profileData.skills.includes(skill)
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-background border-border hover:bg-muted'
                    }`}
                  >
                    {skill}
                  </button>
                ))}
              </div>
              <Button 
                variant="outline" 
                size="sm"
                className="btn-add-custom-skill"
                onClick={() => {
                  const customSkill = prompt('Enter custom skill:')
                  if (customSkill) toggleSkill(customSkill)
                }}
              >
                + Add Custom Skill
              </Button>
            </div>

            {profileData.skills.length > 0 && (
              <div>
                <label className="block font-medium mb-4">Provide Proof for Your Skills</label>
                <div className="space-y-6">
                  {profileData.skills.map(skill => (
                    <Card key={skill} className="file-preview-card p-6">
                      <h4 className="font-medium mb-4">{skill}</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Upload Project/Certificate</label>
                          <div className="btn-upload-project-file border-2 border-dashed border-border rounded-lg p-4 text-center">
                            <Button variant="outline" size="sm">
                              📁 Choose File
                            </Button>
                            <p className="text-xs text-muted-foreground mt-1">PDF, JPG, PNG up to 10MB</p>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Explain Your Experience</label>
                          <Textarea
                            className="textarea-explanation"
                            placeholder="Describe what you built / contributed..."
                            value={profileData.skillProofs[skill]?.explanation || ''}
                            onChange={(e) => handleSkillExplanation(skill, e.target.value)}
                            rows={4}
                          />
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            <Button 
              className="btn-next-step w-full"
              onClick={() => setCurrentStep('step3')}
              disabled={profileData.skills.length === 0}
            >
              Next →
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  if (currentStep === 'step3') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex items-center justify-center p-4">
        <Card className="frame-profile-builder-step3 w-full max-w-3xl p-8">
          <div className="mb-8">
            <h2 className="title-step3 text-2xl font-bold mb-2">Step 3: Roles & Interests</h2>
            <div className="w-full bg-muted rounded-full h-2 mb-4">
              <div className="bg-primary h-2 rounded-full w-3/4"></div>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <label className="block font-medium mb-4">Roles You're Open To</label>
              <div className="multi-select-roles-open-to flex flex-wrap gap-2">
                {roleOptions.map(role => (
                  <button
                    key={role}
                    onClick={() => toggleRole(role)}
                    className={`px-4 py-2 rounded-lg border transition-all ${
                      profileData.rolesOpenTo.includes(role)
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-background border-border hover:bg-muted'
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block font-medium mb-2">Goals for This Semester</label>
              <Textarea
                className="textarea-goals"
                placeholder="What do you want to build this semester? Share your aspirations, projects you want to work on, or skills you want to develop..."
                value={profileData.goals}
                onChange={(e) => setProfileData(prev => ({ ...prev, goals: e.target.value }))}
                rows={4}
              />
            </div>

            <div>
              <label className="block font-medium mb-4">What Excites You?</label>
              <div className="tag-picker-excites-you flex flex-wrap gap-2">
                {excitingTagsOptions.map(tag => (
                  <button
                    key={tag}
                    onClick={() => toggleExcitingTag(tag)}
                    className={`px-4 py-2 rounded-lg border transition-all ${
                      profileData.excitingTags.includes(tag)
                        ? 'bg-purple-600 text-white border-purple-600'
                        : 'bg-background border-border hover:bg-muted'
                    }`}
                  >
                    ✨ {tag}
                  </button>
                ))}
              </div>
            </div>

            <Button 
              className="btn-next-step w-full"
              onClick={() => setCurrentStep('step4')}
              disabled={profileData.rolesOpenTo.length === 0 || !profileData.goals.trim()}
            >
              Next →
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  if (currentStep === 'step4') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-blue-50 flex items-center justify-center p-4">
        <Card className="frame-profile-builder-step4 w-full max-w-2xl p-8">
          <div className="mb-8">
            <h2 className="title-step4 text-2xl font-bold mb-2">Step 4: Final Touches</h2>
            <div className="w-full bg-muted rounded-full h-2 mb-4">
              <div className="bg-primary h-2 rounded-full w-full"></div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block font-medium mb-2">LinkedIn Profile</label>
              <Input
                className="input-linkedin-url"
                placeholder="https://linkedin.com/in/yourprofile"
                value={profileData.linkedinUrl}
                onChange={(e) => setProfileData(prev => ({ ...prev, linkedinUrl: e.target.value }))}
              />
            </div>

            <div>
              <label className="block font-medium mb-2">GitHub Profile</label>
              <Input
                className="input-github-url"
                placeholder="https://github.com/yourusername"
                value={profileData.githubUrl}
                onChange={(e) => setProfileData(prev => ({ ...prev, githubUrl: e.target.value }))}
              />
            </div>

            <div>
              <label className="block font-medium mb-2">Portfolio Website</label>
              <Input
                className="input-portfolio-url"
                placeholder="https://yourportfolio.com"
                value={profileData.portfolioUrl}
                onChange={(e) => setProfileData(prev => ({ ...prev, portfolioUrl: e.target.value }))}
              />
            </div>

            <div>
              <label className="block font-medium mb-2">Student ID Verification</label>
              <div className="file-upload-student-id border-2 border-dashed border-border rounded-lg p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-500 to-blue-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-2xl">🎓</span>
                </div>
                <Button variant="outline">
                  📄 Upload Student ID
                </Button>
                <p className="text-sm text-muted-foreground mt-2">
                  Upload a clear photo of your student ID (PDF or JPG)
                </p>
              </div>
            </div>

            <Button 
              className="btn-finish-profile w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
              onClick={completeProfile}
            >
              🚀 Complete Profile
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  if (currentStep === 'success') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 flex items-center justify-center p-4">
        <Card className="frame-profile-complete-success w-full max-w-lg p-8 text-center">
          <div className="mb-8">
            <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-green-400 via-blue-500 to-purple-600 rounded-full flex items-center justify-center animate-pulse">
              <span className="text-white text-4xl">🎉</span>
            </div>
            <h2 className="title text-3xl font-bold mb-2">🎉 You're Looped In!</h2>
            <p className="text-muted-foreground mb-4">
              Welcome to the Looped community! Your profile is complete and you're ready to start collaborating.
            </p>
          </div>

          <div className="mb-8">
            <div className="text-badge-earned bg-gradient-to-r from-yellow-100 to-orange-100 border border-yellow-200 rounded-lg p-4">
              <div className="text-2xl mb-2">⭐</div>
              <p className="font-medium text-yellow-800">Badge Earned: Core Looped</p>
              <p className="text-sm text-yellow-700">Successfully completed your profile setup</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4 text-center text-sm">
              <div>
                <div className="font-semibold text-lg text-blue-600">{profileData.skills.length}</div>
                <div className="text-muted-foreground">Skills Added</div>
              </div>
              <div>
                <div className="font-semibold text-lg text-green-600">{profileData.rolesOpenTo.length}</div>
                <div className="text-muted-foreground">Roles Open To</div>
              </div>
              <div>
                <div className="font-semibold text-lg text-purple-600">100%</div>
                <div className="text-muted-foreground">Profile Complete</div>
              </div>
            </div>

            <Button 
              className="btn-go-to-dashboard w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              onClick={goToDashboard}
            >
              🚀 Go to Dashboard
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  return null
}