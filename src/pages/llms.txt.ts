import { NAP, PROVIDER, SERVICES, LOCATIONS, INSURANCE_CARRIERS } from '../lib/data';

const conditions = SERVICES.filter((s) => s.category === 'conditions');
const treatments = SERVICES.filter((s) => s.category === 'treatments');
const vascular = SERVICES.filter((s) => s.category === 'vascular');

export function GET() {
  const content = `# Hudson Pain and Spine — llms.txt

> Hudson Pain and Spine is an interventional pain management practice in Central and Northern New Jersey led by ${PROVIDER.fullName}.

## Practice Overview

- **Name:** ${NAP.name}
- **Provider:** ${PROVIDER.fullName} — ${PROVIDER.title}
- **Certifications:** ${PROVIDER.certifications.join('; ')}
- **Phone:** ${NAP.phone}
- **Email:** ${NAP.email}
- **Website:** ${NAP.website}
- **Primary Address:** ${NAP.address}
- **Hours:** ${NAP.hours}
- **Parking:** ${NAP.parking}
- **Accepting New Patients:** Yes

## Provider Bio

${PROVIDER.bio}

## Locations

${LOCATIONS.map((loc) => `### ${loc.name}
- **Address:** ${loc.address}, ${loc.city}, ${loc.state} ${loc.zip}
- **County:** ${loc.county}
- **Phone:** ${loc.phone}
- **Hours:** ${loc.hours}
- **Primary:** ${loc.isPrimary ? 'Yes' : 'No'}
- **Communities Served:** ${loc.communities.join(', ')}
`).join('\n')}

## Conditions Treated

${conditions.map((s) => `- ${s.name}: ${s.description}`).join('\n')}

## Treatment Options

${treatments.map((s) => `- ${s.name}: ${s.description}`).join('\n')}

## Vascular Care

${vascular.map((s) => `- ${s.name}: ${s.description}`).join('\n')}

## Insurance Accepted

${INSURANCE_CARRIERS.map((c) => `- ${c}`).join('\n')}

## Key Pages

- Homepage: ${NAP.website}
- About: ${NAP.website}/about
- Services: ${NAP.website}/services
- Locations: ${NAP.website}/locations
- Contact: ${NAP.website}/contact
- Testimonials: ${NAP.website}/testimonials
- FAQ: ${NAP.website}/faq
- Blog: ${NAP.website}/blog

## Service Pages

${SERVICES.map((s) => `- ${s.name}: ${NAP.website}/services/${s.slug}`).join('\n')}

## Location Pages

${LOCATIONS.map((loc) => `- ${loc.name}: ${NAP.website}/locations/${loc.slug}`).join('\n')}
`;

  return new Response(content.trim(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
