export const phone = '07545 704 060'
export const call = 'tel:+44' + phone.replace(/\s/g, '').slice(1)
export const email = 'anthony@anthonysdecorating.co.uk'
const template = `Hi Anthony,

I'd like a decorating quote.

Area or postcode:
Rooms and surfaces:
Preferred timing:
Best number to reach me:

Thanks,`
export const quote = `mailto:${email}?subject=Decorating%20quote&body=${encodeURIComponent(template)}`
