import re


def analyze_resume(text):

    skills = [
        "Java",
        "Python",
        "JavaScript",
        "HTML",
        "CSS",
        "React",
        "Node.js",
        "MongoDB",
        "MySQL",
        "Git",
        "GitHub",
        "Machine Learning",
        "Artificial Intelligence"
    ]

    found_skills = []
    text_lower = text.lower()

    for skill in skills:
        pattern = r"\b" + re.escape(skill.lower()) + r"\b"

        if re.search(pattern, text_lower):
            found_skills.append(skill)

    # Resume Score
    score = 0

    # Skills - maximum 40 points
    skill_score = min(len(found_skills) * 4, 40)
    score += skill_score

    # Education - 20 points
    if "education" in text_lower or "b.tech" in text_lower:
        score += 20

    # Projects - 20 points
    if "projects" in text_lower or "project" in text_lower:
        score += 20

    # Certifications - 10 points
    if "certificates" in text_lower or "certification" in text_lower:
        score += 10

    # Objective - 10 points
    if "objective" in text_lower:
        score += 10

    return {
        "skills": found_skills,
        "skill_count": len(found_skills),
        "resume_score": score
    }


def match_job_description(resume_text, job_description):

    skills = [
        "Java",
        "Python",
        "JavaScript",
        "HTML",
        "CSS",
        "React",
        "Node.js",
        "MongoDB",
        "MySQL",
        "Git",
        "GitHub",
        "Machine Learning",
        "Artificial Intelligence",
        "AWS",
        "SQL"
    ]

    resume_lower = resume_text.lower()
    job_lower = job_description.lower()

    required_skills = []
    matched_skills = []
    missing_skills = []

    for skill in skills:

        pattern = r"\b" + re.escape(skill.lower()) + r"\b"

        if re.search(pattern, job_lower):

            required_skills.append(skill)

            if re.search(pattern, resume_lower):
                matched_skills.append(skill)
            else:
                missing_skills.append(skill)

    if len(required_skills) > 0:
        match_percentage = int(
            len(matched_skills) / len(required_skills) * 100
        )
    else:
        match_percentage = 0

    return {
        "required_skills": required_skills,
        "matched_skills": matched_skills,
        "missing_skills": missing_skills,
        "match_percentage": match_percentage
    }


def generate_suggestions(
    resume_text,
    resume_score,
    match_percentage,
    missing_skills
):

    suggestions = []
    resume_lower = resume_text.lower()

    # Missing Skills
    for skill in missing_skills:

        suggestions.append(
            f"Consider adding {skill} skills or a project using {skill} if you have relevant experience."
        )

    # Resume Score
    if resume_score < 70:

        suggestions.append(
            "Improve your resume score by adding more relevant technical skills, projects and certifications."
        )

    elif resume_score < 85:

        suggestions.append(
            "Your resume is good, but adding more relevant skills and measurable project achievements can improve it."
        )

    else:

        suggestions.append(
            "Your resume has a strong overall structure. Keep your skills and projects aligned with the target job."
        )

    # Job Match
    if match_percentage < 60:

        suggestions.append(
            "The job match is low. Focus on the important skills mentioned in the job description."
        )

    elif match_percentage < 80:

        suggestions.append(
            "Your job match is moderate. Adding relevant missing skills can improve your match percentage."
        )

    else:

        suggestions.append(
            "Your job match is strong. Highlight your matched skills prominently in your resume."
        )

    # Projects
    if "project" in resume_lower or "projects" in resume_lower:

        suggestions.append(
            "Add measurable results to your projects, such as performance improvement, users handled or accuracy achieved."
        )

    else:

        suggestions.append(
            "Add 2-3 relevant technical projects with technologies used and measurable outcomes."
        )

    # Certifications
    if "certificate" not in resume_lower and "certification" not in resume_lower:

        suggestions.append(
            "Consider adding relevant certifications to strengthen your resume."
        )

    return suggestions