# Moving medtech.co.ke to the new website

Date of all records and checks: 2026-12-14.
Nothing in the live DNS has been changed. The website move is waiting for the person who holds the registrar login.

## 1. Read this first

- The old WordPress site is online today and still shows casino spam links on its home page. Every day before the move, visitors and search engines see them.
- Email for medtech.co.ke is on the same server as the old site, and the mail record points at the bare domain. If only the website address is changed, incoming email stops. Do section 6 in order.
- Do not cancel the Truehost hosting. It runs the email, and it appears to run the DNS.
- The new site is already public at `https://medtech-website-delta.vercel.app`. Vercel Authentication covers only the other deployment addresses. It will not cover `medtech.co.ke` either, so the site is public on the domain as soon as the DNS changes. No Vercel setting has to be removed.

## 2. Recommended route

Route (a): keep the nameservers where they are and change only the records listed in section 5.

Route (b), moving the nameservers to Vercel, is not recommended now. Every mail, DKIM, SPF, DMARC and service record would have to be copied into Vercel by hand, and one missed record breaks email. It can be done later, after email has moved off the old server.

## 3. Who holds what

| Item | Value | How it was found |
|---|---|---|
| Registrar | Truehost (listed as Truehost AI), Nairobi, +254 20 7903111 | KENIC RDAP |
| Registered | 2024-05-23 | KENIC RDAP |
| Expires | 2027-05-23. Renew before this date | KENIC RDAP |
| Registry status | client transfer prohibited | KENIC RDAP |
| Nameservers | `ns1.cloudoon.com`, `ns2.cloudoon.net`, `ns3.cloudoon.org` | DNS |
| Web and mail server | `51.68.131.131` (`pld111c.truehost.cloud`) | DNS and reverse DNS |
| DNSSEC | Not signed | KENIC RDAP |

One fault to report to Truehost: the registry lists the third nameserver as `ns3.cloudoonorg` (no dot before `org`), which does not exist. The other two work.

## 4. Records today (2026-12-14)

TTL is 14400 seconds (4 hours) unless stated.

| Name | Type | Value | Used for |
|---|---|---|---|
| `medtech.co.ke` | A | `51.68.131.131` | Website and mail |
| `www` | CNAME | `medtech.co.ke` | Website |
| `medtech.co.ke` | MX | `0 medtech.co.ke` | Incoming email |
| `medtech.co.ke` | TXT | `v=spf1 +a +mx include:_spf.truehostcloud.com ~all` | SPF |
| `medtech.co.ke` | TXT | `brevo-code:a137ac622846da4a7c018db39fccc291` | Brevo ownership |
| `_dmarc` | TXT | `v=DMARC1;p=quarantine;sp=quarantine;adkim=r;aspf=s;pct=100;fo=0;rf=afrf;ri=86400;rua=mailto:dmarc-reports@truehostcloud.com;ruf=mailto:dmarc-reports@truehostcloud.com` | DMARC |
| `default._domainkey` | TXT | RSA key, see below the table | DKIM of the server |
| `brevo1._domainkey` | CNAME | `b1.medtech-co-ke.dkim.brevo.com` | DKIM of Brevo |
| `brevo2._domainkey` | CNAME | `b2.medtech-co-ke.dkim.brevo.com` | DKIM of Brevo |
| `mail` | CNAME | `medtech.co.ke` | Mail server name |
| `webmail`, `autodiscover`, `autoconfig`, `cpanel`, `whm`, `ftp`, `webdisk`, `cpcontacts`, `cpcalendars` | A | `51.68.131.131` | Mail and hosting tools |
| `_autodiscover._tcp` | SRV | `0 0 443 cpanelemaildiscovery.cpanel.net` | Mail client setup |
| `_caldav._tcp`, `_carddav._tcp` | SRV | `0 0 2079 medtech.co.ke` | Calendar and contacts |
| `_caldavs._tcp`, `_carddavs._tcp` | SRV | `0 0 2080 medtech.co.ke` | Calendar and contacts |

No AAAA record and no CAA record exist.

The value of `default._domainkey` is:

```
v=DKIM1; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAwdoP7pQK2KtjWJG6GtcVCnmosX9EmODaE90Bz/7xtG+F8/iStE5JMpwARLiMMVM0cld9zRhHrD8Ms1eg2OKOQRKMknriK5l2OGUPEh4VtmjibOLKVnl+8hEgFaaJJKVdLbqhBH7n0f+qhWtebbLF1FoEItjE7ZyZprF7Bnyo/K8Jpi6kvOKb/Q+e0R8haAtMo8L7WqNKum0tRG3PjhQC3+4r4+ZcjQCK+lxCQErPJA8I1LdDU3BPlpLphsuV1q2EISFnMmSgrK7KJfKYJUSyDFUFEIRxF+2AKxosFG7h5+nll0hEHfdDA1Z5Oi+e20yY2LEMlddiioLjWUVQJ32aZQIDAQAB;
```

This list was built from public DNS and public certificate logs. A name that nobody can guess would not show. The full zone export in step 1 is the authoritative list.

## 5. Records to set

Change these. Leave every other record as it is.

| Step | Name | Type now | Set to |
|---|---|---|---|
| Email first | `mail` | CNAME to `medtech.co.ke` | Delete the CNAME. Add A `51.68.131.131` |
| Email first | `medtech.co.ke` | MX `0 medtech.co.ke` | MX `0 mail.medtech.co.ke` |
| Email first | `medtech.co.ke` | SPF with `+a` | `v=spf1 +mx ip4:51.68.131.131 include:_spf.truehostcloud.com ~all` |
| Email first | the four calendar and contacts SRV records | target `medtech.co.ke` | target `mail.medtech.co.ke`, same ports |
| Website | `medtech.co.ke` | A `51.68.131.131` | Two A records: `216.198.79.1` and `64.29.17.1` |
| Website | `www` | CNAME `medtech.co.ke` | CNAME `8328e24e3a75d7d1.vercel-dns-017.com` |

If the panel accepts only one A record, use `216.198.79.1`. Older values that Vercel still accepts: A `76.76.21.21` and CNAME `cname.vercel-dns.com`.

No Vercel verification TXT record is needed. Both domains are already on the Vercel project and show as verified. `www` redirects to `medtech.co.ke` with a 308.

### Contact form email records

The website's contact form sends through Resend as `forms@medtech.co.ke`. Three more records are needed. They only add to the zone; they do not touch the mail records above, and they can go in at any time.

| Name | Type | Set to |
|---|---|---|
| `resend._domainkey` | TXT | The DKIM key Resend shows for this domain |
| `send` | MX, priority 10 | `feedback-smtp.<region>.amazonses.com` |
| `send` | TXT | `v=spf1 include:amazonses.com ~all` |

Copy the exact values from the Resend Domains page after `medtech.co.ke` is added there. The key and the region are particular to that account, so they are not written here. Press Verify in Resend once they are in. The existing DMARC record passes through the DKIM signature.

## 6. Steps for the person with the login

The menu names below are the usual cPanel names. They were not seen in this account.

### Step 1. At least one day before

1. Sign in to the Truehost client area, open the hosting service for medtech.co.ke, then open cPanel.
2. Open Backup, and download a full account backup. Keep it offline. It is evidence of the hack. Do not restore any of it to the new site.
3. Open Zone Editor, then Manage for medtech.co.ke. Screenshot every record, and compare it with section 4. Send the screenshots to M5.
4. Open Email Accounts and write down every address. Open Forwarders too.
5. Change the cPanel password, the Truehost password, every mailbox password and every FTP account password. Turn on two-factor sign-in.
6. In Zone Editor, set the TTL to 300 on the `medtech.co.ke` A record, the MX record, `www` and `mail`.
7. Ask Truehost support four questions:
   - Is the DNS zone edited in this cPanel, and does it stay if the website files are removed?
   - Will the mail certificate still renew after `medtech.co.ke` and `www` point elsewhere?
   - Please fix the nameserver `ns3.cloudoonorg` at the registry.
   - Is the server clean, given the website on it was compromised?

### Step 2. Move the mail name (website unchanged)

1. Ask everyone with a phone or computer mail app to set the incoming and outgoing server to `mail.medtech.co.ke`. A server set to `medtech.co.ke` stops working in step 3. Webmail is at `https://webmail.medtech.co.ke`.
2. In Zone Editor, make the four "Email first" changes in section 5.
3. In cPanel open Email Routing and select Local Mail Exchanger.
4. Wait 4 hours. Send one email from an outside address (for example Gmail) to a medtech.co.ke mailbox, and one reply back. Both must arrive. Tell M5 the result. Do not continue until both arrive.

### Step 3. Point the website at Vercel

1. Tell M5 the time, and wait for M5 to confirm that the latest code is deployed.
2. In Zone Editor, make the two "Website" changes in section 5.
3. Do not change MX, TXT, `mail` or `webmail` in this step.
4. Send the two test emails again.

### Step 4. After 48 hours without a problem

1. Remove or disable the WordPress files and database in cPanel. Keep the backup from step 1. Keep the hosting plan and the mailboxes.
2. Set the TTL values back to 14400.

## 7. What M5 does

Before the move:

1. Merge the pull request that holds this file, then confirm that production was deployed from main. Until then the live site names the `.vercel.app` address as its canonical address.
2. Decide the Vercel plan (section 10).
3. Add `medtech.co.ke` in Resend, then set `RESEND_API_KEY` in Vercel. The project has no environment variables today, so the form cannot send. See `docs/SECRETS_CHECKLIST.md`.
4. Set `NEXT_PUBLIC_SITE_URL` to `https://medtech.co.ke` in Vercel (Production). The code already defaults to this value.
5. If the admin dashboard is deployed by then, set `ADMIN_AUTH=on`, `ADMIN_PASSWORD` and `ADMIN_SECRET` first. `/admin` answered 404 on 2026-12-14.

The VERCEL_TOKEN step. Check first whether it is still needed. On 2026-12-14 the repository was public and Vercel built the pull request for this file by itself, so the Vercel and GitHub connection appears to be on. If it is, do not add the token: every change would deploy twice, and `.github/workflows/vercel-deploy.yml` should be removed instead. Add the token only if the repository is made private again or the connection is removed:

1. Sign in to Vercel and open `vercel.com/account/tokens`.
2. Create a token. Scope it to the team "nenemwaniki's projects" and give it an expiry date. Copy it once. Do not paste it into chat or email.
3. In GitHub open M5-Engineering-PLC/Medtech-website, then Settings, Secrets and variables, Actions, New repository secret.
4. Name it `VERCEL_TOKEN`, paste the value, and save.
5. Open Actions, Vercel deploy, and re-run the latest run on main.

After the move:

1. Run section 8. Vercel issues the HTTPS certificate by itself once the records resolve. Check the Domains page of the project shows Valid Configuration.
2. Add the domain in Google Search Console, submit `https://medtech.co.ke/sitemap.xml`, and request a security review to clear the spam listings.

## 8. How to check

Run in a terminal. Each line has the answer to expect after the move.

```
nslookup -type=A medtech.co.ke 8.8.8.8          216.198.79.1 and 64.29.17.1
nslookup -type=CNAME www.medtech.co.ke 8.8.8.8  8328e24e3a75d7d1.vercel-dns-017.com
nslookup -type=MX medtech.co.ke 8.8.8.8         mail.medtech.co.ke
nslookup -type=A mail.medtech.co.ke 8.8.8.8     51.68.131.131
nslookup -type=TXT medtech.co.ke 8.8.8.8        SPF line from section 5, and brevo-code
nslookup -type=TXT _dmarc.medtech.co.ke 8.8.8.8  unchanged
curl -I https://medtech.co.ke/                  200, server: Vercel
curl -I https://www.medtech.co.ke/about         308 to https://medtech.co.ke/about
curl -I https://medtech.co.ke/about-us          308 to /about
curl https://medtech.co.ke/robots.txt           Sitemap: https://medtech.co.ke/sitemap.xml
curl -I https://webmail.medtech.co.ke/          answers with no certificate error
```

## 9. Rollback

- Website only: set the `medtech.co.ke` A record back to `51.68.131.131` (delete the two Vercel records), and set `www` back to CNAME `medtech.co.ke`. With TTL 300 this takes a few minutes. It brings back the compromised site, so use it only as a short stop.
- Email: keep `mail`, MX and SPF as in section 5. They work with either website. To undo them, restore the values in section 4.

## 10. Risks and decisions

- Vercel Hobby plan. The Vercel Terms of Service, section 4, limit the Hobby plan to "personal or non-commercial use" and let Vercel disable Hobby sites without notice. This project is on Hobby. A programme website built by a company for a client organisation is unlikely to count as personal use. Recommendation: move the project to a Pro team (paid) before launch, or get a written answer from Vercel. M5 decides. The terms also let Vercel use Hobby plan content to train AI models unless the team opts out in its settings.
- Old mail certificate. It names `medtech.co.ke` and `www` as well as `mail` and `webmail`, and it expires on 2027-02-22. After the move the server cannot prove it controls the first two names. Check in January 2027 that it renewed for `mail` and `webmail`.
- HSTS. The new site tells browsers to use only HTTPS on `medtech.co.ke` and on every name under it (`includeSubDomains`). If a mail or cPanel certificate lapses, browsers will refuse the page with no way to continue.
- Email stays on a server that hosted a hacked site. Plan to move mail to a managed provider. Treat that as a separate job.

## 11. Verified and assumed

Verified on 2026-12-14:

- Every record in section 4, against public DNS.
- Registrar data, against KENIC RDAP.
- Ports 21, 80, 143, 443, 465, 587, 993, 995, 2083 and 2096 answer on `51.68.131.131`, with a certificate valid to 2027-02-22.
- The old home page contains casino links.
- The Vercel values in section 5, read from Vercel after adding both domains.

Assumed, not verified:

- The DNS zone is edited in cPanel on the Truehost account.
- Somebody uses the medtech.co.ke mailboxes. Mail was not tested. Port 25 did not answer from the test network, which many networks block.
- Brevo is still used to send email.

## 12. Checklist

Done:

- [x] Current DNS captured
- [x] `medtech.co.ke` and `www.medtech.co.ke` added to the Vercel project, with `www` redirecting
- [x] Canonical address, robots, sitemap and old-address redirects fixed in code (waiting for merge and deploy)

Waiting on M5:

- [ ] Merge and deploy
- [ ] Vercel plan decision
- [ ] Contact form key
- [ ] `VERCEL_TOKEN`, or remove the workflow

Waiting on the login holder:

- [ ] Backup, zone export, password changes, TTL 300
- [ ] Truehost questions
- [ ] Mail records and email test
- [ ] Website records
- [ ] WordPress removed, TTL restored
