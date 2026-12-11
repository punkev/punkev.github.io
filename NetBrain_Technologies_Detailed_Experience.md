# Kevin Dsouza | NetBrain Technologies

## 1. Employment overview

- **Company:** NetBrain Technologies
- **Location:** Burlington, Massachusetts
- **Position:** Application Security Engineer (Co-op)
- **Period:** January 10, 2022 – August 31, 2022 (dates recorded in the retrieved CV). Earlier career summaries use January–September 2022; confirm against employment records before submitting formal applications.
- **Focus:** Product security, web and API penetration testing, DevSecOps, vulnerability management, security automation and test infrastructure.

## 2. Professional summary

Worked on securing NetBrain's enterprise software through manual application security assessments, automated vulnerability scanning, secure CI/CD integration and remediation support. Built and maintained Jenkins pipelines that supported software builds and security testing, evaluated findings from static, dynamic and software composition analysis tools, and helped prioritize actionable vulnerabilities. Maintained virtualized Windows and Linux test environments, automated environment provisioning and documented security findings, remediation guidance and security processes.

## 3. Manual web application and API penetration testing

### Responsibilities

- Conducted manual security assessments of web applications and APIs using Burp Suite and Postman.
- Evaluated authentication, authorization, input validation and business-logic controls.
- Tested application functionality in isolated environments to identify security weaknesses without disrupting production systems.
- Analyzed and reproduced findings to distinguish exploitable vulnerabilities from scanner noise.
- Documented security findings, reproduction details and remediation recommendations.
- Supported developers in investigating vulnerabilities and validating fixes.

### Vulnerability areas

Authentication weaknesses, access-control failures, injection vulnerabilities and business-logic flaws are consistent with the documented testing scope. Earlier resume drafts also referenced SQL injection, XSS, SSRF, IDOR, authorization bypass and logging weaknesses. These individual finding categories should be confirmed before presenting them as vulnerabilities personally discovered at NetBrain.

### Illustrative assessment workflow

1. Understand the product release, application functionality and security testing scope.
2. Establish a controlled testing environment and identify application/API entry points.
3. Capture requests with Burp Suite or exercise APIs with Postman.
4. Evaluate authentication, authorization and server-side input validation.
5. Reproduce suspected findings and establish their practical impact.
6. Document evidence, risk and recommended corrective controls.
7. Retest fixes where applicable.

This workflow describes how the documented responsibilities can be explained in interviews; it is not a verified internal NetBrain procedure.

## 4. DevSecOps and Jenkins CI/CD pipelines

### Responsibilities

- Built and maintained Jenkins CI/CD pipelines supporting automated software builds and application security testing.
- Integrated automated security scanning into release workflows.
- Supported SAST, DAST and SCA activities to identify weaknesses across source code, running applications and third-party dependencies.
- Configured Qualys DAST for both standalone testing and Jenkins-integrated execution.
- Reviewed scan results, prioritized findings and supported remediation before releases.
- Used Jenkins and PowerShell for test environment provisioning and automation.

### Illustrative architecture

```mermaid
flowchart TD
    A[Software build or release] --> B[Jenkins CI/CD]
    B --> C[SAST: SonarQube]
    B --> D[SCA: Mend / WhiteSource]
    B --> E[Provision Windows and Linux test environment]
    E --> F[DAST: Qualys]
    C --> G[Security finding triage]
    D --> G
    F --> G
    G --> H[Remediation and documentation]
    H --> I[Validation and retesting]
```

The diagram is a conceptual reconstruction, not an original pipeline configuration. Exact stage ordering, scanner thresholds, credentials handling, triggers and release-blocking policies are not established by the available CV.

## 5. Static application security testing (SAST)

- Executed and reviewed static analysis scans using SonarQube; Snyk was also listed in the broader scanning toolset.
- Analyzed reported vulnerabilities in the context of application code and functionality.
- Prioritized actionable findings and identified potential false positives.
- Supported remediation recommendations and developer investigation.

**Technical explanation:** SAST examines source code or related build artifacts without requiring a running application. Effective triage considers data flow, source-to-sink reachability, sanitization, access controls and actual execution context. These are explanatory concepts, not claims that every technique was implemented in the NetBrain role.

## 6. Dynamic application security testing (DAST)

- Configured and executed Qualys web application scanning in standalone and Jenkins-integrated environments.
- Evaluated runtime security findings against deployed application instances.
- Used manual testing to complement automated scanning and assess exploitability.
- Supported the investigation and remediation of identified application weaknesses.

**Technical explanation:** DAST evaluates an application from the outside while it is running. It complements SAST by testing observable runtime behavior, although coverage depends on authentication, crawling and application accessibility.

## 7. Software composition analysis (SCA)

- Used Mend (formerly WhiteSource) to identify security issues in third-party software dependencies.
- Reviewed dependency vulnerability findings and assessed remediation options.
- Recommended dependency updates or compensating controls where appropriate.
- Used Snyk as part of the documented application security scanning toolset.

**Technical explanation:** Dependency triage can consider affected versions, direct versus transitive dependencies, reachable vulnerable functionality, exploit prerequisites, upgrade compatibility and compensating controls. Exact NetBrain scoring policies and exceptions are not available.

## 8. Vulnerability triage and remediation

- Reviewed findings generated by manual assessments and automated security tools.
- Prioritized exploitable findings and reduced false positives through contextual analysis.
- Documented vulnerability details and recommended corrective actions.
- Collaborated with development stakeholders on remediation and validation.
- Maintained security documentation to support repeatable processes.

Earlier career summaries mention Jira-based finding consolidation and a vulnerability management policy covering prioritization, remediation SLAs and escalation. Confirm ownership, implementation and exact policy scope before claiming these as completed deliverables.

## 9. Virtualized security test infrastructure

- Maintained VMware Horizon-based testing environments.
- Worked with Linux backend and Windows frontend virtual machines.
- Automated VM provisioning using Jenkins and PowerShell.
- Used mRemoteNG for remote access and management of test systems.
- Configured reverse proxies to support testing environments.
- Maintained controlled environments for manual assessments and automated scanners.

### Illustrative environment

```mermaid
flowchart LR
    A[Jenkins / PowerShell provisioning] --> B[Windows frontend VM]
    A --> C[Linux backend VM]
    D[Security tester] --> E[Reverse proxy / application access]
    E --> B
    B --> C
    D --> F[mRemoteNG / remote management]
    F --> B
    F --> C
```

Actual network topology, proxy placement, protocols and VM image configuration require confirmation. The diagram shows a plausible conceptual arrangement only.

## 10. Security documentation and collaboration

- Documented vulnerabilities, remediation steps, security policies and onboarding information in Confluence.
- Supported development teams with security finding investigation and remediation guidance.
- Helped make application security testing repeatable through automation and documentation.

## 11. Technical skills and tools

| Domain | Tools / skills documented in career records |
| --- | --- |
| Manual application testing | Burp Suite, Postman, web and API security testing |
| Static analysis | SonarQube |
| Dynamic analysis | Qualys DAST |
| Dependency security | Mend / WhiteSource; Snyk in the broader scanning toolset |
| CI/CD | Jenkins |
| Automation | PowerShell; Bash referenced in earlier experience records |
| Virtualization | VMware Horizon |
| Operating systems | Linux, Windows; Kali Linux referenced in earlier records |
| Remote management | mRemoteNG |
| Infrastructure | Reverse proxy configuration, virtual machine provisioning |
| Documentation | Confluence; Jira referenced in earlier career summaries |
| Methodologies | Secure SDLC, OWASP practices; SANS referenced in earlier records |

Semgrep and OWASP ZAP appeared in earlier NetBrain experience summaries and broader technical experience, but the retrieved CV does not explicitly attribute them to this role. Confirm before including them as NetBrain-specific tools.

## 12. Resume-ready experience bullets

**Application Security Engineer (Co-op) | NetBrain Technologies | Burlington, MA**

- Conducted manual web application and API security assessments using Burp Suite and Postman, evaluating authentication, authorization, input validation and business-logic controls.
- Built and maintained Jenkins CI/CD pipelines for automated software builds and application security testing, incorporating static, dynamic and software composition analysis workflows.
- Executed and triaged security scans using SonarQube, Qualys, Snyk and Mend, prioritizing exploitable vulnerabilities and reducing false positives through contextual analysis.
- Configured Qualys DAST scans for standalone and Jenkins-integrated environments and assessed vulnerable third-party dependencies using Mend, recommending remediation and compensating controls.
- Automated provisioning of Linux backend and Windows frontend virtual machines using Jenkins and PowerShell, maintained VMware Horizon test environments and configured reverse proxies.
- Documented vulnerabilities, remediation guidance, security policies and onboarding procedures in Confluence while supporting developers in security issue resolution.

## 13. Interview-ready introduction

During my co-op at NetBrain Technologies, I worked in application and product security with a combination of manual penetration testing, DevSecOps automation and vulnerability management. I tested web applications and APIs using Burp Suite and Postman, and worked with tools such as SonarQube, Qualys, Snyk and Mend to perform and triage automated security assessments. I also built and maintained Jenkins pipelines, integrated Qualys DAST into automated workflows, and automated Windows and Linux virtual machine provisioning using Jenkins and PowerShell. My responsibilities included maintaining VMware Horizon test environments, configuring reverse proxies, documenting findings and supporting remediation. This experience gave me a foundation in embedding security into the software development lifecycle while retaining manual testing and contextual vulnerability analysis.

## 14. Interview discussion topics and project narratives

These prompts are grounded in documented work, but specific results, implementation details and examples must come from your recollection.

### Project A: Jenkins security automation

- **Context:** Security testing needed to be supported within software build and release workflows.
- **Contribution:** Maintained Jenkins pipelines and integrated automated security testing, including Qualys DAST.
- **Discussion points:** Pipeline triggers, scanner configuration, test environment readiness, report collection, failure handling and vulnerability triage.
- **Result:** Supported repeatable security testing; no verified numerical improvement is available.

### Project B: Manual web and API assessments

- **Context:** Automated tools do not reliably identify every authentication, authorization or business-logic weakness.
- **Contribution:** Performed manual assessments with Burp Suite and Postman and evaluated security findings.
- **Discussion points:** Request analysis, session handling, authorization testing, input validation, proof of impact and remediation validation.
- **Result:** Documented findings and supported remediation. Specific examples require confirmation.

### Project C: Automated test environment provisioning

- **Context:** Application assessments required controlled Windows and Linux environments.
- **Contribution:** Used Jenkins and PowerShell to automate VM provisioning and maintained VMware Horizon environments, remote management and reverse proxy configurations.
- **Discussion points:** Environment setup, configuration consistency, scanner connectivity, troubleshooting and isolation.
- **Result:** Supported repeatable testing environments; time savings are not quantified in the retrieved CV.

### Project D: Third-party dependency risk

- **Context:** Third-party components can introduce vulnerabilities into enterprise software.
- **Contribution:** Used Mend to identify vulnerable dependencies, assess findings and recommend fixes or compensating controls.
- **Discussion points:** Dependency versions, exploitability, upgrade feasibility, false positives and risk acceptance.
- **Result:** Supported risk-informed remediation; no verified vulnerability counts are available.

## 15. Career positioning

NetBrain established a practical foundation in product security, security testing automation, secure development workflows and vulnerability management. The subsequent Citibank role expanded that foundation into white-box penetration testing, manual secure code review, API security, threat modeling and enterprise application security assessments. Together, these experiences support positioning for application security, product security, penetration testing and DevSecOps security engineering roles.

## 16. Source notes and items requiring confirmation

This document reconstructs experience from the retrieved `KEVIN_DSOUZA_CV.pdf`, `Kevin_Dsouza_Cover_Letter.pdf` and historical career discussions. It is not an employer-verified work history. Where historical resume drafts conflict with the CV, the CV is preferred.

- **Employment dates:** CV states January 10–August 31, 2022; some earlier summaries state January–September 2022.
- **Semgrep and OWASP ZAP:** Earlier summaries associate these with NetBrain, but the retrieved CV does not explicitly do so.
- **Bash, Python, JavaScript, Jira and policy ownership:** Earlier discussions or suggested resume rewrites mention these; confirm exact contributions before formal use.
- **Metrics:** An earlier assistant-written resume draft mentioned approximately 40% improvement in triage/turnaround. This is not supported by the retrieved CV and is excluded from the resume-ready claims.
- **Specific findings:** Confirm actual vulnerability examples, severity, product scope and remediation outcomes.
- **Architecture:** Both Mermaid diagrams are illustrative reconstructions, not original internal diagrams.
- **Confidentiality:** No proprietary source code, internal endpoints, credentials or customer information is included.
