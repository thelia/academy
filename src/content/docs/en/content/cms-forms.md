---
translatedFrom: '397c1372062e'
title: Create a contact form
description: Build a form (contact, call-back request), place it on a page and read the answers received.
thelia: '3.5.0'
verified: 2026-12-30
sidebar:
  order: 80
  badge:
    text: Module
    variant: note
sources:
  - capture:content/cms-forms
  - thelia-modules/TheliaCMS:Form/Admin/CmsFormAdminController.php:46
  - thelia-modules/TheliaCMS:Form/Admin/CmsFormType.php:69
  - thelia-modules/TheliaCMS:Form/Admin/CmsFormFieldType.php:82
  - thelia-modules/TheliaCMS:Form/FieldType.php:25
  - thelia-modules/TheliaCMS:Form/FormCode.php:27
  - thelia-modules/TheliaCMS:Form/RetentionPolicy.php:28
  - thelia-modules/TheliaCMS:Generation/Admin/SectionChoices.php:72
  - thelia-modules/TheliaCMS:templates/backOffice/default-twig/forms/edit.html.twig:42
  - thelia-modules/TheliaCMS:templates/backOffice/default-twig/forms/_submission_statuses.html.twig:8
  - thelia-modules/TheliaCMS:Form/SubmissionRateLimiter.php:35
  - thelia-modules/TheliaCMS:Form/SubmissionStore.php:70
  - thelia-modules/TheliaCMS:Form/SubmissionMailer.php:154
  - thelia-modules/TheliaCMS:Form/SubmissionExport.php:102
  - thelia-modules/TheliaCMS:templates/backOffice/default-twig/forms/submissions.html.twig:31
  - thelia-modules/TheliaCMS:Partial/Definition/FormPartial.php:33
  - thelia-modules/TheliaCMS:README.md:949
---

A form collects what your visitors write to you: a request for information, a quote, a call-back request. You build it field by field, then place it on a page of your site.

**Before you start:** the TheliaCMS module must be installed and activated, because it is not shipped with a standard installation. The left menu then shows **CMS**. For the form to be visible, you need a page: see [Build pages with the mouse](/en/content/cms-pages/).

## Step 1: create the form

1. In the left menu, click **CMS**, then **Forms**.
2. Click **New form**.

![The list of forms](../../../../assets/captures/en/content/cms-forms/list.png)

3. In **Name**, enter the title shown above the form on the site. Example: `Call-back request`.
4. In **Code**, enter the name a page uses to call this form. Example: `callback`. Use lowercase letters, digits and hyphens, with no spaces or accents.
5. In **Introduction**, write one or two sentences shown before the first field. Example: `Leave your details and we will call you back.`
6. In **Button label**, write the text of the send button. Example: `Call me back`. If left empty, the button shows "Send".
7. In **Message after sending**, write what the visitor reads in place of the form once it is sent. Example: `Thank you, we have received your request.`
8. In **Send answers to**, enter the e-mail address that receives each message. Example: `contact@example.org`. For several addresses, separate them with commas. If left empty, the answers are only kept in the back office.
9. Click **Create this form**.

![The creation form, with the name and the code filled in](../../../../assets/captures/en/content/cms-forms/new.png)

The legal notice, the receipt and the retention period are described in step 3. You can leave them as they are.

## Step 2: add the fields

A field is a question asked to the visitor: their name, their phone number, their message. A form with no field is not shown on the site, and the screen tells you so with a yellow banner.

The form screen opens after creation. The fields are listed on the left, and the **Add a field** panel is on the right.

![The form screen, with the panel to add a field](../../../../assets/captures/en/content/cms-forms/edit.png)

1. In **Kind of field**, choose the form of the answer:
   - **Single line of text**: a name, a city;
   - **Email address** and **Phone number**;
   - **Several lines of text**: a message;
   - **Drop-down list** and **One choice among several**: the visitor picks among answers you write;
   - **Tick box**: yes or no;
   - **Date** and **Country**;
   - **Agreement to be contacted**: a box the visitor ticks themselves, never ticked in advance.
2. In **Label**, write the question as the visitor reads it. Example: `Your phone number`.
3. In **Name**, write a short name, with no spaces or accents, that identifies this answer in the form. The visitor does not see it, and the e-mails you receive and the answers table (CSV) show the label instead of the name. Example: `phone`. Start with a lowercase letter, then use lowercase letters, digits or underscores (`_`).
4. Tick **This field has to be filled in** if the visitor cannot send the form without answering. The field then shows a star in the list.
5. Optional: **Placeholder** shows a grayed text in the field, for example `555 123 4567`, and **Help text** shows a sentence under the field. Never use the placeholder in place of the label.
6. For a drop-down list or a choice among several, enter one answer per line in **Answers offered**. For several lines of text, **Height in lines** sets the size of the field.
7. Click **Add to the form**.

Repeat for each field. On each row, the arrows move the field up or down, **Edit** reopens it in the panel on the right and the trash icon removes it.

## Step 3: set up sending and keeping the answers

Under the list of fields, the **Form settings** box groups what happens after sending.

![The form settings](../../../../assets/captures/en/content/cms-forms/settings.png)

- **This form accepts answers**: untick to close the form without removing it from the pages where it is placed. The list of forms then shows **Closed** instead of **Open**.
- **Legal notice**: the text that says what the answers are used for, how long they are kept and who to ask to see or delete them. It is shown just above the button.
- **Privacy policy page**: look up your privacy policy page by typing a few letters of its title. The legal notice links to it.
- **Send a receipt to the person who wrote**: the visitor receives a confirmation e-mail, whose title you write in **Receipt subject** and whose text you write in **Receipt message**. The form must have a field of the e-mail address type, and the same address receives three receipts a day at most.
- **Keep the answers in the back office**: untick to send the answers by e-mail only and keep nothing.
- **Delete answers after**: a number of days, 365 by default. With `0`, the answers are kept until you delete them.
- **Report a sent form to the measurement tools**: useful if you follow the visits to your site with an audience measurement tool. Leave the box as it is if you have none.

Click **Save** after any change.

## Step 4: place the form on a page

The form appears on the site only when a page contains it.

1. In the left menu, click **CMS**, then **Pages**, and open the page that should carry the form. Example: a `Contact us` page.
2. Click **Edit content**.
3. In the page preview, on the right, click the **Add a section** button placed after the last section. On a page that is still empty, click **Or add a section by hand**.
4. In the **Content of the site** group, click **Form**.

![The "Add a section" window, with the Form section](../../../../assets/captures/en/content/cms-forms/add.png)

5. In the left column, click the **Sections** tab, then **Edit by hand** under the **Form** section.
6. In **Form**, choose the name of your form. Example: `Call-back request`. Check this choice: the section comes with a form already selected, which is not necessarily yours.
7. Click **Save this section**.

![The Form section, set to "Demande de rappel"](../../../../assets/captures/en/content/cms-forms/section.png)

8. Click **Publish** to put the page online.

The page keeps only a reference to the form: adding or changing a field later shows on the page without publishing it again.

## Step 5: read the answers

1. In **CMS** > **Forms**, click **Answers** on the form's row. From the form screen, the **Answers** button at the top right does the same.
2. If you are testing, wait a few seconds before you send. To stop robots, a form sent less than three seconds after the page appeared is not saved, even though the thank-you message is shown.
3. Tabs filter the answers by status: **Current**, **New**, **Handled**, **Archived** or **All**. **Current** gathers the new and handled answers, without the archived ones.
4. To find a message, enter the person's e-mail address in **Search by email address**.

![The list of answers, empty while the form has received nothing](../../../../assets/captures/en/content/cms-forms/answers.png)

To sort answers, tick them, choose for example **Mark as handled** or **Archive** in the **With the selected answers…** list, then confirm. The **Answer summary** button gives an overview of the answers, and **Export as CSV** downloads them as a table, if your profile is allowed to.

## The result

The form appears in **CMS** > **Forms** with the **Open** status and its number of fields. Once the page is published, each message sent arrives at the address you entered and is added to the list of answers.
