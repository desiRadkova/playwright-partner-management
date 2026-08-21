# Partner Management - Open Questions

During manual and automated testing, the following questions and
clarifications were identified.

## Authentication

1. Should the user session have an expiration time?
   - If yes, what is the expected timeout?
   - What should happen when the session expires?

## Localization

2. During manual testing, the application was displayed in English,
   while during automated testing it was displayed in Bulgarian.
   Should the application language be controlled by a user/environment
   setting?

3. The Create Partner button was observed as both:
   - "New partner"
   - "Нов партньор"

   Is Bulgarian the expected language for the test environment?

## Partner Logo

4. What image formats are supported for the partner logo?
   - PNG?
   - JPG/JPEG?
   - GIF?
   - SVG?
   - Other?

5. Is there a maximum file size for the logo?

## Mobile Application

6. What is the expected behaviour of the
   "Скрий в мобилното приложение" / "Hide in mobile app" checkbox?

7. How can this behaviour be validated?
   - UI?
   - API?
   - Database?
   - Mobile application?

## Phone Number

8. When a country other than Bulgaria is selected, should the telephone
   country code be automatically updated?

9. How should the telephone number be stored?
   - Full international number, e.g. +359888123456
   - Country code and local number separately
   - Other format?

10. During manual testing, entering a country code changes the country
    flag automatically. This behaviour was not consistent for the UK
    country code. Is this expected or should it be reported as a defect?

11. What phone number formats are supported?
    - Mobile only?
    - Landline?
    - International numbers?
    - Specific country formats?

## Partner Name

12. Is a one-character partner name valid?

13. What is the maximum allowed length for the partner name?

## Description

14. What is the maximum allowed length for the partner description?

15. Is HTML/Markdown/plain text expected for the description?

## Services

16. Is there a limit to the number of services that can be selected for
    a partner?

## Test Data / Environment

17. Should test data created by automated tests be cleaned up after the
    test?

18. Is there a dedicated test environment/database for automated tests?

19. How could I search a partner by Name, Address, Telephone, Services, Contact Person...?

20. Could we have dublicate Prtners?