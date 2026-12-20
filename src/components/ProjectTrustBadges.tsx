import { CheckCircle2 } from 'lucide-react'
import type { Project } from '../types'

type ProjectTrustBadgesProps = {
    project: Project
}

export function ProjectTrustBadges({ project }: ProjectTrustBadgesProps) {
    const badges = []

    if (project.dtcpStatus === 'VERIFIED' && project.dtcpApprovalNumber?.trim() && project.dtcpVerifiedAt) {
        badges.push({
            label: 'DTCP Approved',
            detail: `Approval no. ${project.dtcpApprovalNumber.trim()} · Verified ${project.dtcpVerifiedAt}`,
        })
    }

    if (project.reraStatus === 'VERIFIED' && project.reraRegistrationNumber?.trim() && project.reraVerifiedAt) {
        badges.push({
            label: 'TS RERA Registered',
            detail: `Registration no. ${project.reraRegistrationNumber.trim()} · Verified ${project.reraVerifiedAt}`,
        })
    }

    const confirmedBanks = project.bankNames?.map(name => name.trim()).filter(Boolean) ?? []
    if (project.bankLoanStatus === 'VERIFIED' && confirmedBanks.length && project.bankConfirmationDate) {
        badges.push({
            label: 'Bank Loan Available',
            detail: `${confirmedBanks.join(', ')} · Confirmed ${project.bankConfirmationDate}. Subject to lender eligibility; financing is not guaranteed.`,
        })
    }

    if (!badges.length) return null

    return <ul className="project-trust-badges" aria-label={`Verified information for ${project.name}`}>
        {badges.map(badge => <li className="project-trust-badge" key={badge.label}>
            <CheckCircle2 size={16} aria-hidden="true" />
            <span><strong>{badge.label}</strong><small>{badge.detail}</small></span>
        </li>)}
    </ul>
}