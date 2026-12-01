import re
from typing import List, Dict, Any, Optional

def normalize_tag(tag: str) -> str:
    """Normalize tag for matching: lowercase, strip punctuation, strip spaces."""
    cleaned = re.sub(r'[^\w\s]', '', tag.strip().lower())
    return re.sub(r'\s+', ' ', cleaned)

def calculate_tag_similarity(input_tags: List[str], project_tags: List[str]) -> Dict[str, Any]:
    """
    Computes tag similarity metrics between user input tags and an existing project's tags.
    """
    if not input_tags or not project_tags:
        return {
            "score": 0.0,
            "matched_tags": [],
            "jaccard": 0.0,
            "coverage": 0.0
        }

    norm_input = {normalize_tag(t): t for t in input_tags if t.strip()}
    norm_proj = {normalize_tag(t): t for t in project_tags if t.strip()}

    set_input = set(norm_input.keys())
    set_proj = set(norm_proj.keys())

    if not set_input or not set_proj:
        return {
            "score": 0.0,
            "matched_tags": [],
            "jaccard": 0.0,
            "coverage": 0.0
        }

    intersection = set_input.intersection(set_proj)
    union = set_input.union(set_proj)

    jaccard_score = len(intersection) / len(union) if union else 0.0
    input_coverage = len(intersection) / len(set_input) if set_input else 0.0
    proj_coverage = len(intersection) / len(set_proj) if set_proj else 0.0

    # Combined composite similarity score (weighted towards input coverage and Jaccard)
    composite_score = (input_coverage * 0.55) + (jaccard_score * 0.35) + (proj_coverage * 0.10)
    composite_percentage = round(composite_score * 100, 1)

    matched_original_tags = [norm_input[k] for k in intersection]

    return {
        "score": composite_percentage,
        "matched_tags": matched_original_tags,
        "jaccard": round(jaccard_score * 100, 1),
        "input_coverage": round(input_coverage * 100, 1),
        "proj_coverage": round(proj_coverage * 100, 1)
    }

def calculate_title_similarity(title1: str, title2: str) -> float:
    """Calculates simple word overlap ratio between two titles."""
    w1 = set(re.findall(r'\w+', title1.lower())) - {"a", "an", "the", "using", "for", "in", "with", "and", "of", "system", "based"}
    w2 = set(re.findall(r'\w+', title2.lower())) - {"a", "an", "the", "using", "for", "in", "with", "and", "of", "system", "based"}

    if not w1 or not w2:
        return 0.0

    overlap = len(w1.intersection(w2))
    return (overlap / min(len(w1), len(w2))) * 100

def evaluate_idea(
    input_title: str,
    input_domain: str,
    input_tags: List[str],
    existing_projects: List[Dict[str, Any]],
    sub_domains: Optional[List[str]] = None,
    features: Optional[List[str]] = None
) -> Dict[str, Any]:
    """
    Evaluates a proposed project idea against existing projects in the repository.
    Combines tech tags, sub-domains, and core features for comprehensive comparison.
    Returns similarity analysis, matched projects, status flag (RED, YELLOW, GREEN), and suggestions.
    """
    analysis_results = []
    max_similarity = 0.0
    most_similar_project = None

    # Combine input_tags with sub_domains and features if provided
    combined_input_tags = list(input_tags or [])
    if sub_domains:
        combined_input_tags.extend(sub_domains)
    if features:
        combined_input_tags.extend(features)

    for proj in existing_projects:
        # Check domain relevance multiplier
        proj_domain = proj.get("domain", "")
        domain_match = (proj_domain.strip().lower() in input_domain.strip().lower() or input_domain.strip().lower() in proj_domain.strip().lower())
        
        proj_tags = list(proj.get("tags") or [])
        if proj.get("tech_stack"):
            proj_tags.extend(proj.get("tech_stack"))
        if proj.get("sub_domain"):
            proj_tags.append(proj.get("sub_domain"))

        tag_sim = calculate_tag_similarity(combined_input_tags, proj_tags)
        title_sim = calculate_title_similarity(input_title, proj["title"])

        # Final similarity rating gives heavy weight to feature tags (75%) and title words (25%)
        combined_sim = (tag_sim["score"] * 0.75) + (title_sim * 0.25)
        
        # If domain matches exactly, keep full score; if different domain, slightly scale down
        if not domain_match:
            combined_sim *= 0.85

        combined_sim = min(100.0, round(combined_sim, 1))

        match_detail = {
            "project_id": proj["id"],
            "title": proj["title"],
            "domain": proj["domain"],
            "tags": proj_tags,
            "similarity": combined_sim,
            "tag_similarity": tag_sim["score"],
            "title_similarity": round(title_sim, 1),
            "matched_tags": tag_sim["matched_tags"],
            "domain_match": domain_match,
            "is_showcase": proj.get("is_showcase", False)
        }

        analysis_results.append(match_detail)

        if combined_sim > max_similarity:
            max_similarity = combined_sim
            most_similar_project = match_detail

    # Sort analysis by highest similarity
    analysis_results.sort(key=lambda x: x["similarity"], reverse=True)

    # Determine alert level according to requirements:
    # > 60% -> RED (Duplicate Warning)
    # 30% - 60% -> YELLOW (Moderate Overlap)
    # < 30% -> GREEN (Unique / Original)
    if max_similarity > 60.0:
        status = "RED"
        badge_color = "red"
        status_title = "Duplicate Project Warning (>60% Overlap)"
        status_message = f"High similarity detected ({max_similarity}%). Significant overlap with existing senior projects."
        recommendation = "Consider pivoting your core algorithms or adding novel technical modules before submission."
    elif max_similarity >= 30.0:
        status = "YELLOW"
        badge_color = "yellow"
        status_title = "Moderate Overlap Detected (30%-60%)"
        status_message = f"Moderate similarity score ({max_similarity}%). Project shares features with existing repository entries."
        recommendation = "Highlight your unique technical differentiators, architecture, or custom dataset."
    else:
        status = "GREEN"
        badge_color = "green"
        status_title = "Fresh & Unique Project (<30% Overlap)"
        status_message = f"Low similarity score ({max_similarity}%). Excellent! Your project idea appears distinct and original."
        recommendation = "Great job! Your project idea is ready for formal faculty guide approval."

    # Generate tag suggestions to help students make their project unique
    suggested_unique_tags = []
    if most_similar_project:
        existing_tags_set = set(normalize_tag(t) for t in most_similar_project["tags"])
        common_enhancements = [
            "Blockchain Audit Trail", "Zero Trust Auth", "Edge AI Processing",
            "Real-time Analytics", "Biometric Encryption", "Multi-Tenant Cloud",
            "Mobile Push Notifications", "Explainable AI (XAI)", "Automated Reporting",
            "Federated Learning", "Microservices Architecture", "OAuth2 / SAML SSO"
        ]
        suggested_unique_tags = [t for t in common_enhancements if normalize_tag(t) not in existing_tags_set][:4]

    return {
        "status": status,
        "badge_color": badge_color,
        "status_title": status_title,
        "status_message": status_message,
        "max_similarity": max_similarity,
        "most_similar_project": most_similar_project,
        "all_matches": analysis_results[:5],
        "recommendation": recommendation,
        "suggested_tags": suggested_unique_tags,
        "suggested_unique_tags": suggested_unique_tags
    }

