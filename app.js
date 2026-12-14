/* ==========================================================================
   Iron Rain SecOps Solutions — Interactive Behavior (Zero Dependencies)
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Live Albuquerque Mountain Time Clock
     ------------------------------------------------------------------------ */
  const clockEl = document.querySelector('[data-abq-clock]');
  if (clockEl) {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: 'America/Denver',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
          timeZoneName: 'short',
        }).format(now);
        clockEl.textContent = `ABQ ${formatted}`;
      } catch {
        clockEl.textContent = 'ABQ Mountain Time';
      }
    };
    updateClock();
    setInterval(updateClock, 30000);
  }

  /* ------------------------------------------------------------------------
     2. Accessible Mobile Menu Toggle
     ------------------------------------------------------------------------ */
  const navToggle = document.querySelector('[data-nav-toggle]');
  const siteNav = document.querySelector('[data-site-nav]');
  if (navToggle && siteNav) {
    const closeNav = () => {
      siteNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.textContent = 'Menu';
    };

    navToggle.addEventListener('click', () => {
      const open = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.textContent = open ? 'Close' : 'Menu';
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && siteNav.classList.contains('is-open')) {
        closeNav();
        navToggle.focus();
      }
    });

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeNav);
    });
  }

  /* ------------------------------------------------------------------------
     3. Case Study Filter & Native <dialog> Deep-Dive Viewer
     ------------------------------------------------------------------------ */
  const CASE_DATA = {
    'zia-machining': {
      code: 'IR-2025-114 · CYBERSECURITY & COMPLIANCE',
      title: 'Zia Precision Machining — CMMC Level 2 & OT Floor Segmentation',
      client: 'Zia Precision Machining, LLC · Rio Rancho, NM (64 employees)',
      kpis: [
        { val: '110 / 110', label: 'NIST 800-171 controls met' },
        { val: '0 findings', label: 'Prime contractor audit' },
        { val: '11 weeks', label: 'Discovery to assessment' },
      ],
      challenge:
        'As a tier-2 aerospace and Sandia-adjacent CNC supplier, Zia faced contract suspension from two prime contractors unless they closed 47 open NIST SP 800-171 gaps. Legacy shop-floor Mazak and Haas CNC controllers sat on the same flat VLAN as corporate accounting workstations.',
      solution: [
        'Architected physical and VLAN segmentation isolating 19 CNC machines behind Fortinet firewalls with strict unidirectional DNC transfer policies.',
        'Migrated Controlled Unclassified Information (CUI) into a hardened Microsoft 365 GCC High enclave with FIDO2 hardware MFA.',
        'Deployed IronWatch MDR across all 68 corporate endpoints and 3 local file servers with 24/7 Albuquerque watch-floor escalation.',
        'Authored a complete System Security Plan (SSP), incident response playbook, and staff training binder owned outright by Zia.',
      ],
      outcome:
        'Passed prime contractor compliance review with zero findings, retained $4.8M in multi-year aerospace purchase orders, and cut cyber insurance renewal premiums by 29%.',
      stack: 'Microsoft 365 GCC High · Fortinet FortiGate · IronWatch MDR · YubiKey FIDO2 · Tailscale',
    },
    'bosque-ortho': {
      code: 'IR-2025-089 · WEB ENGINEERING & HIPAA SECOPS',
      title: 'Bosque Orthopedic & Spine Group — HIPAA Portal & Ransomware Hardening',
      client: 'Bosque Orthopedic & Spine · 3 Clinics (ABQ & Santa Fe, 92 staff)',
      kpis: [
        { val: '-38%', label: 'Patient intake drop-off' },
        { val: '0.8s', label: 'Mobile page load (LCP)' },
        { val: '15 min', label: 'Immutable backup RPO' },
      ],
      challenge:
        'A bloated agency WordPress website crashed twice during open enrollment, lacked WCAG accessibility, and sent patients to paper PDF packets that front-desk staff re-keyed manually. Meanwhile, legacy flat clinic networks carried high ransomware exposure.',
      solution: [
        'Rebuilt the public web presence and encrypted patient pre-registration workflow with strict BAA-covered hosting and WCAG 2.1 AA compliance.',
        'Replaced legacy VPN tunnels between ABQ and Santa Fe clinics with redundant SD-WAN and immutable air-gapped Veeam backups.',
        'Implemented automated Intune patching, endpoint containment via IronWatch MDR, and quarterly simulated phishing drills for clinical staff.',
      ],
      outcome:
        'Online appointment requests rose 44% in 90 days, front-desk intake time dropped by 14 hours/week across three clinics, and the practice passed its annual HIPAA Security Risk Analysis cleanly.',
      stack: 'Static Edge + Encrypted Intake API · CloudFlare WAF · Microsoft Intune · IronWatch MDR · Veeam',
    },
    'high-desert-civil': {
      code: 'IR-2026-018 · MANAGED IT & B2B WEB',
      title: 'High Desert Civil & Structural — CAD Infrastructure & RFP Website Rebuild',
      client: 'High Desert Civil & Structural · Journal Center, ABQ (41 staff)',
      kpis: [
        { val: '5.8s → 0.7s', label: 'Site load time improvement' },
        { val: '99.98%', label: 'Workstation & file uptime' },
        { val: '2.1 hrs', label: 'Avg field ticket resolution' },
      ],
      challenge:
        'Field engineers waiting 20+ minutes to sync AutoCAD Civil 3D drawings over an aging office VPN, paired with a 9-year-old firm website that municipal RFP reviewers struggled to read on tablets.',
      solution: [
        'Deployed high-throughput fiber failover with localized NVMe cache appliances and identity-aware zero-trust access for field laptops.',
        'Took over full SandiaStack Managed IT operations including hardware lifecycle procurement and 2-hour on-site ABQ dispatch.',
        'Designed and engineered a crisp B2B project portfolio and municipal qualifications center with filterable NMDOT/municipal project sheets.',
      ],
      outcome:
        'Cut remote CAD sync times by 82%, eliminated Monday-morning VPN helpdesk spikes, and directly supported winning two municipal drainage design contracts in Bernalillo County.',
      stack: 'SandiaStack IT · Ubiquiti Enterprise · Azure Files Hybrid · Eleventy/Vanilla JS Web · Cloudflare',
    },
    'coronado-freight': {
      code: 'IR-2025-142 · 24/7 MDR & CUSTOMER PORTAL',
      title: 'Coronado Freight & Cold Storage — Multi-Site SecOps & Dispatch Portal',
      client: 'Coronado Freight & Cold Storage · Sunport Industrial Corridor (115 staff)',
      kpis: [
        { val: '12 min', label: 'SOC containment SLA' },
        { val: '4 sites', label: 'SD-WAN active-active' },
        { val: '-61%', label: 'Status check phone calls' },
      ],
      challenge:
        'After a neighboring regional carrier suffered a 6-day ransomware outage, Coronado needed 24/7 security monitoring across 4 New Mexico and El Paso depots plus a way for B2B wholesale shippers to verify cold-chain dock status without calling dispatch.',
      solution: [
        'Rolled out IronWatch MDR sensors on 118 endpoints, warehouse handhelds, and EDI servers with automated host isolation rules.',
        'Built a lean B2B shipper portal tied read-only to Coronado’s WMS database showing live pallet temperature logs, BOL PDFs, and dock ETAs.',
        'Standardized dual-ISP cellular failover across all four loading facilities so scanning never stops during local fiber cuts.',
      ],
      outcome:
        'Blocked a credential-stuffing and BEC attempt within 9 minutes in Q4 2025 and cut repetitive shipper status calls by 61%.',
      stack: 'IronWatch MDR · Fortinet SD-WAN · Node/PostgreSQL Read-Replica Portal · Entra ID SSO',
    },
    'acoma-legal': {
      code: 'IR-2026-004 · EMAIL SECURITY & FIRM WEB',
      title: 'Acoma Trail Legal LLP — Wire-Fraud Defense & Client Document Vault',
      client: 'Acoma Trail Legal LLP · Downtown Albuquerque (28 staff)',
      kpis: [
        { val: '100%', label: 'DMARC reject enforcement' },
        { val: '0', label: 'Successful BEC events' },
        { val: '+52%', label: 'Qualified B2B inquiries' },
      ],
      challenge:
        'Real estate and commercial litigation firms are prime targets for wire-transfer interception. Acoma Trail experienced two spoofed-domain phishing attempts targeting closing clients while running an outdated brochure site.',
      solution: [
        'Hardened Microsoft 365 with Conditional Access, enforced strict SPF/DKIM/DMARC p=reject, and locked down external forwarding rules.',
        'Replaced ad-hoc email attachments with a branded, expiring-link encrypted client document vault hosted on Iron Rain’s managed infrastructure.',
        'Designed a serious, editorial firm website centered on partner credentials, New Mexico commercial practice areas, and fast mobile contact.',
      ],
      outcome:
        'Eliminated domain spoofing complaints completely, satisfied title-insurer security questionnaires in under 24 hours, and increased inbound commercial consults by 52%.',
      stack: 'Microsoft 365 Defender · DMARC/MTA-STS · Encrypted Document Vault · Static HTML/CSS Web',
    },
    'cibola-mechanical': {
      code: 'IR-2025-127 · MANAGED IT & COMMERCIAL WEB',
      title: 'Cibola Valley Mechanical — Field MDM & Commercial Service Website',
      client: 'Cibola Valley Mechanical · South Valley ABQ (53 staff)',
      kpis: [
        { val: '36 iPads', label: 'Zero-touch MDM managed' },
        { val: '99.1%', label: 'Monthly patch compliance' },
        { val: '3.2x', label: 'Commercial PM leads' },
      ],
      challenge:
        'Thirty-six HVAC and plumbing technicians carried unmanaged personal and company tablets with shared logins, causing billing errors and lost service photos. Their website looked like a residential coupon flyer despite doing 80% commercial B2B work.',
      solution: [
        'Migrated all field devices into Jamf/Intune zero-touch MDM with per-technician SSO, lost-device remote wipe, and automated app deployment.',
        'Consolidated three overlapping IT vendors into one SandiaStack IT retainer with transparent per-user pricing.',
        'Built a B2B-focused commercial mechanical website featuring an interactive preventive-maintenance scope request tool for facility managers.',
      ],
      outcome:
        'Onboarded 9 new technicians in under 20 minutes each and tripled inbound commercial maintenance contract requests across central New Mexico.',
      stack: 'SandiaStack IT · Apple Business Manager / MDM · Microsoft 365 · Custom Web Lead Tool',
    },
  };

  const filterButtons = document.querySelectorAll('[data-case-filter]');
  const caseCards = document.querySelectorAll('[data-case-category]');
  if (filterButtons.length && caseCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const selected = btn.getAttribute('data-case-filter');
        filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        caseCards.forEach((card) => {
          const cats = (card.getAttribute('data-case-category') || '').split(' ');
          card.hidden = selected !== 'all' && !cats.includes(selected);
        });
      });
    });
  }

  const caseDialog = document.getElementById('case-dialog');
  if (caseDialog) {
    document.querySelectorAll('[data-open-case]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const id = trigger.getAttribute('data-open-case');
        const data = CASE_DATA[id];
        if (!data) return;

        caseDialog.querySelector('[data-dialog-code]').textContent = data.code;
        caseDialog.querySelector('[data-dialog-title]').textContent = data.title;
        caseDialog.querySelector('[data-dialog-client]').textContent = data.client;
        caseDialog.querySelector('[data-dialog-challenge]').textContent = data.challenge;
        caseDialog.querySelector('[data-dialog-outcome]').textContent = data.outcome;
        caseDialog.querySelector('[data-dialog-stack]').textContent = data.stack;

        const kpiHost = caseDialog.querySelector('[data-dialog-kpis]');
        kpiHost.innerHTML = '';
        data.kpis.forEach((k) => {
          const box = document.createElement('div');
          box.className = 'dialog-kpi';
          const strong = document.createElement('strong');
          strong.textContent = k.val;
          const span = document.createElement('span');
          span.textContent = k.label;
          box.append(strong, span);
          kpiHost.append(box);
        });

        const solHost = caseDialog.querySelector('[data-dialog-solution]');
        solHost.innerHTML = '';
        data.solution.forEach((item) => {
          const li = document.createElement('li');
          li.textContent = item;
          solHost.append(li);
        });

        caseDialog.showModal();
      });
    });

    caseDialog.addEventListener('click', (e) => {
      if (e.target === caseDialog) caseDialog.close();
    });
  }

  /* ------------------------------------------------------------------------
     4. Field Notes / Security Advisories Reader (<dialog>)
     ------------------------------------------------------------------------ */
  const NOTE_DATA = {
    'cyber-insurance-2026': {
      meta: 'ADVISORY IR-NOTE-041 · NOV 2026 · TREVOR CALLAHAN, CISA',
      title: 'Why New Mexico Small Businesses Are Getting Non-Renewed on Cyber Insurance in 2026',
      paragraphs: [
        'Over the past twelve months, we reviewed 31 cyber insurance renewal applications for Albuquerque and Santa Fe companies between 15 and 180 employees. Nearly half received either a 40%+ premium jump or an outright declination on first submission — almost always for the same four missing technical controls.',
        'First: phishing-resistant MFA on remote access and admin portals. SMS codes no longer satisfy major underwriters like Coalition, Chubb, or Travelers. Hardware tokens (FIDO2) or number-matched authenticator policies with Conditional Access are now baseline.',
        'Second: 24/7 EDR/MDR coverage on servers AND workstations — not just antivirus. Insurers explicitly ask whether alerts are triaged after hours by a human SOC with host-isolation authority.',
        'Third: immutable, offline-tested backups separated from Active Directory credentials. If your backup console uses the same domain admin password as your file server, underwriters treat your recovery capability as zero.',
        'Fourth: external attack-surface hygiene. Forgotten RDP ports, unpatched SSL-VPN appliances, and stale WordPress marketing servers show up immediately in the automated scans carriers run before quoting. Fixing these four controls ahead of renewal typically pays for itself in year one.',
      ],
    },
    'wireguard-vpn-exit': {
      meta: 'ENGINEERING IR-NOTE-038 · OCT 2026 · DAVID MONTOYA, CISSP',
      title: 'Retiring Legacy SSL-VPN Appliances Across 25-to-150 Person Offices',
      paragraphs: [
        'For the last three years, perimeter SSL-VPN appliances have been the #1 initial access vector in small-business ransomware intrusions across the Southwest. Every critical CVE turns into an emergency weekend patch cycle for IT teams that already have enough on their plate.',
        'In our SandiaStack IT standard, we stopped deploying exposed SSL-VPN portals for new clients. Instead, we pair identity-bound mesh overlays (Tailscale or WireGuard managed through Entra ID) with outbound-only connectors — leaving zero listening ports on the office firewall.',
        'For field teams in civil engineering, healthcare, and trades, the practical difference is immediate: laptops reconnect transparently when switching from office Wi-Fi to a cellular hotspot on I-25 without dropping CAD sessions or prompting for five-step VPN logins.',
        'Migration takes less than one week for a typical 40-person Albuquerque office and cuts perimeter attack surface to near zero.',
      ],
    },
    'wordpress-debt': {
      meta: 'WEB ARCHITECTURE IR-NOTE-034 · SEP 2026 · RACHEL LINDSTROM',
      title: 'The Real Cost of a Plugin-Heavy B2B WordPress Site ($14k/Year in Hidden Debt)',
      paragraphs: [
        'Small businesses rarely think of their marketing website as part of their security perimeter — until an unpatched form plugin gets exploited to inject spam redirects, harvest contact submissions, or get the company domain blocklisted by enterprise email filters.',
        'When we audit B2B company websites in New Mexico, we routinely find 35 to 55 third-party plugins, three conflicting page builders, 6-second mobile load times, and nobody who knows where the hosting credentials live.',
        'Our MesaWeb Commercial architecture takes the opposite approach: clean semantic HTML/CSS/JS compiled to static edge delivery for public pages, paired with isolated, audited API endpoints only where real application state exists (client portals, RFQ calculators, HIPAA intake).',
        'The result is sub-second load times, zero database vulnerabilities on your marketing site, WCAG 2.1 AA accessibility out of the box, and clean code your business owns completely.',
      ],
    },
  };

  const noteDialog = document.getElementById('note-dialog');
  if (noteDialog) {
    document.querySelectorAll('[data-open-note]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const note = NOTE_DATA[btn.getAttribute('data-open-note')];
        if (!note) return;
        noteDialog.querySelector('[data-note-meta]').textContent = note.meta;
        noteDialog.querySelector('[data-note-title]').textContent = note.title;
        const body = noteDialog.querySelector('[data-note-body]');
        body.innerHTML = '';
        note.paragraphs.forEach((text) => {
          const p = document.createElement('p');
          p.textContent = text;
          body.append(p);
        });
        noteDialog.showModal();
      });
    });

    noteDialog.addEventListener('click', (e) => {
      if (e.target === noteDialog) noteDialog.close();
    });
  }

  /* ------------------------------------------------------------------------
     5. Client Portal & P1 Incident Triage Dialog
     ------------------------------------------------------------------------ */
  const portalDialog = document.getElementById('portal-dialog');
  if (portalDialog) {
    document.querySelectorAll('[data-open-portal]').forEach((btn) => {
      btn.addEventListener('click', () => portalDialog.showModal());
    });
    portalDialog.addEventListener('click', (e) => {
      if (e.target === portalDialog) portalDialog.close();
    });

    const portalForm = portalDialog.querySelector('[data-portal-form]');
    const portalResult = portalDialog.querySelector('[data-portal-result]');
    if (portalForm && portalResult) {
      portalForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const org = (portalForm.querySelector('#portal-org')?.value || '').trim();
        const sev = portalForm.querySelector('input[name="severity"]:checked')?.value || 'standard';
        if (!org) {
          portalResult.hidden = false;
          portalResult.className = 'form-status form-status--err';
          portalResult.textContent = 'Enter your organization name or client code to route this request.';
          portalForm.querySelector('#portal-org')?.focus();
          return;
        }
        const ticket = 'IR-' + Math.floor(100000 + Math.random() * 900000);
        portalResult.hidden = false;
        portalResult.className = 'form-status form-status--ok';
        portalResult.textContent =
          sev === 'p1'
            ? `P1 Bridge Reserved (${ticket}) for ${org}. On-call Albuquerque SOC engineer paged. Call (505) 482-9140 ext. 9 immediately and quote ${ticket}.`
            : `Support ticket ${ticket} queued for ${org}. Named service pod notified — standard first response within 15 minutes during business hours.`;
        portalForm.reset();
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. Interactive B2B Scope & Retainer Estimator
     ------------------------------------------------------------------------ */
  const estimator = document.querySelector('[data-estimator]');
  if (estimator) {
    const seatsInput = estimator.querySelector('#est-seats');
    const seatsOut = estimator.querySelector('[data-est-seats-out]');
    const checks = estimator.querySelectorAll('input[name="est-module"]');
    const webSelect = estimator.querySelector('#est-web');
    const monthlyOut = estimator.querySelector('[data-est-monthly]');
    const projectOut = estimator.querySelector('[data-est-project]');
    const breakdownList = estimator.querySelector('[data-est-breakdown]');

    const fmt = (n) => '$' + Math.round(n).toLocaleString('en-US');

    const recalc = () => {
      const seats = Number(seatsInput?.value || 25);
      if (seatsOut) seatsOut.textContent = `${seats} staff / endpoints`;

      let monthly = 0;
      let oneTime = 0;
      const lines = [];

      checks.forEach((chk) => {
        if (!chk.checked) return;
        const id = chk.value;
        if (id === 'it') {
          const perSeat = seats >= 60 ? 115 : seats >= 30 ? 128 : 140;
          const cost = Math.max(1400, seats * perSeat);
          monthly += cost;
          lines.push([`SandiaStack IT (${seats} × $${perSeat})`, `${fmt(cost)}/mo`]);
        } else if (id === 'mdr') {
          const perSeat = seats >= 60 ? 48 : 58;
          const cost = Math.max(950, seats * perSeat);
          monthly += cost;
          lines.push([`IronWatch 24/7 MDR (${seats} endpoints)`, `${fmt(cost)}/mo`]);
        } else if (id === 'compliance') {
          const cost = 1250;
          monthly += cost;
          oneTime += 4500;
          lines.push(['ComplianceKit NM (SSP/POA&M + vCISO)', `${fmt(cost)}/mo + $4,500`]);
        } else if (id === 'backup') {
          const cost = 450 + seats * 8;
          monthly += cost;
          lines.push(['Immutable Air-Gapped Backup & DR', `${fmt(cost)}/mo`]);
        }
      });

      const webVal = webSelect?.value || 'none';
      if (webVal === 'marketing') {
        oneTime += 9500;
        monthly += 280;
        lines.push(['MesaWeb B2B Site Rebuild + Hardened Hosting', '$9,500 + $280/mo']);
      } else if (webVal === 'portal') {
        oneTime += 22000;
        monthly += 550;
        lines.push(['MesaWeb Site + Authenticated Client Portal', '$22,000 + $550/mo']);
      } else if (webVal === 'retainer') {
        monthly += 950;
        lines.push(['Web Engineering & Security Care Retainer', '$950/mo']);
      }

      if (lines.length === 0) {
        lines.push(['Select at least one service module', '$0']);
      }

      if (monthlyOut) monthlyOut.textContent = `${fmt(monthly)}/mo`;
      if (projectOut) projectOut.textContent = oneTime > 0 ? fmt(oneTime) : '$0';

      if (breakdownList) {
        breakdownList.innerHTML = '';
        lines.forEach(([label, val]) => {
          const li = document.createElement('li');
          const s1 = document.createElement('span');
          s1.textContent = label;
          const s2 = document.createElement('span');
          s2.textContent = val;
          li.append(s1, s2);
          breakdownList.append(li);
        });
      }
    };

    seatsInput?.addEventListener('input', recalc);
    checks.forEach((c) => c.addEventListener('change', recalc));
    webSelect?.addEventListener('change', recalc);
    recalc();
  }

  /* ------------------------------------------------------------------------
     7. Accessible Intake Form (Blur Validation + Live Receipt, No alert())
     ------------------------------------------------------------------------ */
  const intakeForm = document.querySelector('[data-intake-form]');
  if (intakeForm) {
    // Pre-select focus radio if arriving via ?product=... link
    const params = new URLSearchParams(window.location.search);
    const prodMap = {
      sandiastack: 'managed-it',
      ironwatch: 'secops-mdr',
      compliancekit: 'compliance',
      mesaweb: 'web-portal',
    };
    const presetFocus = prodMap[params.get('product')];
    if (presetFocus) {
      const targetRadio = intakeForm.querySelector(`input[name="focus"][value="${presetFocus}"]`);
      if (targetRadio) targetRadio.checked = true;
    }

    const statusBox = intakeForm.querySelector('[data-form-status]');
    const fields = intakeForm.querySelectorAll('input[required], textarea[required], select[required]');

    const validateField = (el) => {
      const errEl = intakeForm.querySelector(`[data-error-for="${el.id}"]`);
      if (!el.checkValidity()) {
        el.setAttribute('aria-invalid', 'true');
        if (errEl) {
          if (el.validity.valueMissing) {
            errEl.textContent = 'This field is required.';
          } else if (el.validity.typeMismatch && el.type === 'email') {
            errEl.textContent = 'Enter a valid work email address (e.g., name@company.com).';
          } else {
            errEl.textContent = el.validationMessage || 'Please check this entry.';
          }
        }
        return false;
      }
      el.removeAttribute('aria-invalid');
      if (errEl) errEl.textContent = '';
      return true;
    };

    fields.forEach((el) => {
      el.addEventListener('blur', () => {
        if (el.value.trim() !== '') validateField(el);
      });
      el.addEventListener('input', () => {
        if (el.getAttribute('aria-invalid') === 'true') validateField(el);
      });
    });

    intakeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let firstInvalid = null;
      fields.forEach((el) => {
        if (!validateField(el) && !firstInvalid) firstInvalid = el;
      });

      if (firstInvalid) {
        if (statusBox) {
          statusBox.hidden = false;
          statusBox.className = 'form-status form-status--err';
          statusBox.textContent = 'Please fix the highlighted fields before submitting your request.';
        }
        firstInvalid.focus();
        return;
      }

      const name = intakeForm.querySelector('#contact-name')?.value.trim() || 'there';
      const company = intakeForm.querySelector('#contact-company')?.value.trim() || 'your organization';
      const refId = 'ABQ-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);

      const submitBtn = intakeForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Request Logged';
      }

      if (statusBox) {
        statusBox.hidden = false;
        statusBox.className = 'form-status form-status--ok';
        statusBox.innerHTML = '';
        const strong = document.createElement('strong');
        strong.textContent = `Baseline request received — Ref ${refId}. `;
        const span = document.createElement('span');
        span.textContent = `Thanks, ${name}. A partner (David Montoya or Rachel Lindstrom) will follow up regarding ${company} within one business day from our Albuquerque office.`;
        statusBox.append(strong, span);
        statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }
})();
