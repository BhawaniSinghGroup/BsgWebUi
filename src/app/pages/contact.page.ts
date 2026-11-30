import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({ selector: 'bsg-contact-page', standalone: true, imports: [FormsModule, CommonModule], template: `
<section class="page-hero container"><p class="eyebrow">Freelance & contract enquiries</p><h1>One task, a short project<br><em>or extra hands?</em></h1><p class="page-lead">Tell me what your business needs help with. I work directly with clients on clearly scoped freelance projects and short-term development support.</p></section>
<section class="container contact-layout"><div class="contact-note"><p class="eyebrow">Good fit for</p><h2>Website improvements. A feature. A backlog task.</h2><p>You don't need a large brief or a long-term engagement. Share the task, timeline and what success looks like; we can work out whether it's a fit.</p><a href="mailto:info@bhawanisinghgroup.com" class="email-link">info&#64;bhawanisinghgroup.com <span>↗</span></a><a href="tel:+918219449107" class="phone-link">+91 82194 49107 <span>↗</span></a></div>
<form class="contact-form" (ngSubmit)="openEmail(contactForm.value)" #contactForm="ngForm"><div class="form-row"><label>Name <input name="name" required ngModel placeholder="Your name"></label><label>Company <input name="company" ngModel placeholder="Your company or organisation"></label></div><div class="form-row"><label>Email <input type="email" name="email" required ngModel placeholder="you@company.com"></label><label>Phone <span class="optional">Optional</span><input name="phone" ngModel placeholder="Your phone number"></label></div><label>What would you like help with? <select name="need" ngModel><option value="">Choose a type of work</option><option>Website update, maintenance or bug fix</option><option>Web app feature or improvement</option><option>API, automation or integration</option><option>Short-term freelance or contract support</option><option>Prototype or technical guidance</option><option>Something else</option></select></label><label>Your message <textarea name="description" required ngModel rows="5" placeholder="Describe the task, your timeline and what you need delivered"></textarea></label><button class="button button-primary" type="submit" [disabled]="!contactForm.valid">Send project enquiry <span>↗</span></button><p class="form-disclaimer">This opens your email app with the project details prepared. You can review and send it directly to BSG.</p></form></section>` })
export class ContactPageComponent {
  openEmail(values: Record<string, string>): void {
    const subject = encodeURIComponent(`Project enquiry: ${values['need'] || 'General enquiry'} — ${values['company'] || values['name'] || 'Website visitor'}`);
    const body = encodeURIComponent([
      `Name: ${values['name'] || ''}`,
      `Company: ${values['company'] || ''}`,
      `Email: ${values['email'] || ''}`,
      `Phone: ${values['phone'] || 'Not provided'}`,
      `Area: ${values['need'] || 'Not selected'}`,
      '',
      values['description'] || ''
    ].join('\n'));
    window.location.href = `mailto:info@bhawanisinghgroup.com?subject=${subject}&body=${body}`;
  }
}
