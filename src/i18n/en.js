// Український текст → англійський. Один рядок на фразу: "укр|eng".
// {} — місце для числа або іншого підставленого значення.
const pairs = `
Сторінку не знайдено|Page not found
На головну|Back to home
Завантаження профілю...|Loading profile...
Не вдалося перевірити профіль кандидата|Could not check the candidate profile
Спочатку завантажте резюме у форматі PDF|Upload your resume as a PDF first
Для відгуку спочатку потрібно завантажити резюме|You need to upload a resume before applying
Ви вже відгукнулися на цю вакансію|You have already applied for this job
Ця вакансія більше недоступна|This job is no longer available
Не вдалося надіслати відгук|Could not send the application
Перевірка профілю...|Checking profile...
Щоб відгукнутися на вакансію, потрібно увійти в акаунт|Log in to apply for this job
Увійти|Log in
Відгукнутися на вакансію|Apply for this job
Для подання відгуку потрібно спочатку завантажити резюме у форматі PDF|To apply, first upload your resume as a PDF
Перейти до кабінету та завантажити резюме|Go to your dashboard and upload a resume
Вакансія:|Job:
Компанія:|Company:
Резюме: PDF завантажено|Resume: PDF uploaded
Супровідний лист:|Cover letter:
Розкажіть, чому вас зацікавила ця вакансія...|Tell us why this job interests you...
Надсилання...|Sending...
Надіслати відгук|Send application
Вхід через Google недоступний|Google sign-in is unavailable
Google OAuth не описаний у поточному API|Google OAuth is not described in the current API
Не вдалося перевірити авторизацію. Спробуйте пізніше.|Could not verify authorization. Please try again later.
JellyJob — головна|JellyJob — home
Головна навігація|Main navigation
Головна|Home
Шукаєте людей у команду?|Hiring for your team?
Розкажіть, хто ви та яку фірму представляєте. Інші фірми можна додати пізніше в кабінеті.|Tell us who you are and which company you represent. You can add more companies later in your dashboard.
Контактна особа та перша фірма|Contact person and first company
Заповніть ім’я, прізвище та назву компанії.|Enter your first name, last name and company name.
Мої фірми|My companies
Додати фірму|Add company
Додайте фірму, щоб створювати вакансії від її імені.|Add a company to post jobs on its behalf.
Мої вакансії|My jobs
Опублікувати|Publish
Редагування вакансії|Edit job
До кабінету|Back to dashboard
Фірма:|Company:
Оберіть фірму|Choose a company
Спочатку додайте фірму в кабінеті|First add a company in your dashboard
Вакансію збережено, але сервер залишив назву фірми з акаунту.|Job saved, but the server kept the company name from your account.
Вакансії|Jobs
Роботодавці|Employers
Давно не бачились!|Long time no see!
Скучили?|Missed us?
Заходь у свій акаунт, повертайся до пошуку|Log in to your account, get back to exploring
цікавих вакансій та не пропускай нові|interesting jobs and don't miss new
можливості!|opportunities!
Приєднуйся до JellyJob!|Join JellyJob!
Вхід через Facebook недоступний|Facebook sign-in is unavailable
Login повинен містити щонайменше 2 символи.|Login must be at least 2 characters.
Знайти роботу|Find a job
Про нас|About us
Зв’язатися з нами|Contact us
Пошук вакансій|Search jobs
Обране|Favorites
Сповіщення|Notifications
Мій профіль|My profile
Закрити повідомлення|Close message
Переглянути вакансію|View job
Очікує розгляду|Pending review
Очікують|Pending
Переглянуто|Viewed
Переглянуті|Viewed
Запрошення|Invitations
Відхилено|Rejected
Відхилені|Rejected
Невідомий статус|Unknown status
Не вдалося завантажити відгуки|Could not load applications
Мої відгуки|My applications
Відгук успішно надіслано.|Application sent successfully.
Завантаження відгуків...|Loading applications...
Фільтр за статусом|Filter by status
Усі|All
Вакансія|Job
Компанію не вказано|Company not specified
Супровідний лист|Cover letter
Тут поки що порожньо|Nothing here yet
Відгуків із таким статусом немає.|No applications with this status.
Ви ще не надсилали відгуків.|You have not sent any applications yet.
Знайдіть вакансію, яка вам до душі, та відгукніться на неї.|Find a job you like and apply for it.
Знайти вакансії|Find jobs
Не вдалося зберегти зміни.|Could not save changes.
Закрити|Close
Збереження…|Saving…
Зберегти|Save
Скасувати|Cancel
Видалити|Delete
Валюта|Currency
День|Day
Місяць|Month
Рік|Year
Початок роботи|Start date
Закінчення|End date
Ще працюю|I still work here
років|years
рік|year
роки|years
Редагувати|Edit
Додати|Add
До списку анкет|Back to profiles
Особиста інформація|Personal information
Ім’я не вказано|Name not specified
Контактна інформація|Contact information
прихована|hidden
видима|visible
Телефон не вказано|Phone not specified
Email не вказано|Email not specified
Бажана посада|Desired position
Не вказано|Not specified
Бажана зарплата|Desired salary
Досвід роботи|Work experience
Маю досвід роботи|I have work experience
Освіта|Education
Ключові навички|Key skills
Володіння мовами|Languages
Курси, тренінги, сертифікати|Courses, training, certificates
Додаткова інформація|Additional information
Опубліковано:|Published:
Підняти у пошуку|Boost in search
Видалити анкету|Delete profile
Не вдалося зберегти анкету.|Could not save the profile.
Крок {} з 2|Step {} of 2
Крок|Step
з 2|of 2
Створіть анкету у 2 прості кроки|Create your profile in 2 easy steps
Ім’я|First name
Прізвище|Last name
Виберіть місто|Choose a city
Телефон*|Phone*
Телефон|Phone
Зарплата|Salary
Дата народження|Date of birth
Попереднє місце роботи|Previous job
Не маю досвіду роботи|I have no work experience
Посада|Position
Назва компанії|Company name
Сфера компанії|Company industry
Вкажіть свої обов’язки та досягнення на цій роботі|Describe your duties and achievements in this job
Рівень освіти|Education level
Назва навчального закладу|Name of institution
Факультет/спеціальність|Faculty / major
Рік закінчення|Graduation year
Продовжити|Continue
Назад|Back
Скасувати дію|Undo
Повторити дію|Redo
Жирний|Bold
Курсив|Italic
Підкреслений|Underline
Маркований список|Bulleted list
Нумерований список|Numbered list
Форматування|Formatting
Вкажіть свої ключові навички або оберіть їх зі списку нижче|Enter your key skills or pick them from the list below
Показати ще|Show more
По батькові|Middle name
Чоловік|Male
Жінка|Female
Місто, в якому шукаєте роботу|City where you are looking for work
Місто|City
Ваше фото|Your photo
Додати фото|Add photo
Месенджери|Messengers
Посилання та портфоліо|Links and portfolio
Посилання|Link
Ким хочете працювати|What job do you want
Ще одна посада|Another position
Додати посаду|Add position
Тип зайнятості|Employment type
Характер роботи|Work arrangement
Мова|Language
Рівень|Level
Назва курсу чи сертифікату|Course or certificate name
Коротко опишіть, чого ви навчилися|Briefly describe what you learned
Назва розділу|Section title
Розкажіть про себе|Tell us about yourself
Вакансія недоступна|Job unavailable
Завантаження…|Loading…
Завантаження профілю…|Loading profile…
Перевірте дату народження.|Check the date of birth.
Січень|January
Лютий|February
Березень|March
Квітень|April
Травень|May
Червень|June
Липень|July
Серпень|August
Вересень|September
Жовтень|October
Листопад|November
Грудень|December
Вінниця|Vinnytsia
Дніпро|Dnipro
Донецьк|Donetsk
Житомир|Zhytomyr
Запоріжжя|Zaporizhzhia
Івано-Франківськ|Ivano-Frankivsk
Київ|Kyiv
Кропивницький|Kropyvnytskyi
Луганськ|Luhansk
Луцьк|Lutsk
Львів|Lviv
Миколаїв|Mykolaiv
Одеса|Odesa
Полтава|Poltava
Рівне|Rivne
Суми|Sumy
Тернопіль|Ternopil
Ужгород|Uzhhorod
Харків|Kharkiv
Херсон|Kherson
Хмельницький|Khmelnytskyi
Черкаси|Cherkasy
Чернівці|Chernivtsi
Чернігів|Chernihiv
HoReCa (готелі, ресторани, кафе)|HoReCa (hotels, restaurants, cafés)
Виробництво|Manufacturing
Логістика|Logistics
Маркетинг|Marketing
Роздрібна торгівля|Retail
Туризм|Tourism
Інше|Other
Середня|Secondary
Середня спеціальна|Vocational
Незакінчена вища|Incomplete higher
Вища|Higher
Початковий|Beginner
Середній|Intermediate
Вище середнього|Upper-intermediate
Вільно|Fluent
Рідна|Native
Повна зайнятість|Full-time
Неповна зайнятість|Part-time
Проектна робота|Project work
Стажування / практика|Internship / placement
Віддалена робота|Remote work
Позмінна робота|Shift work
Гібридна|Hybrid
В офісі/на місці|Office / on-site
Приготування кавових напоїв|Making coffee drinks
Дотримання санітарних норм|Following hygiene standards
Вміння працювати з касовим апаратом|Operating a cash register
Консультування клієнтів|Advising customers
Знання кавових трендів|Knowledge of coffee trends
Організація робочого місця|Workspace organization
Латте-арт|Latte art
Робота в команді|Teamwork
Стресостійкість|Stress resistance
Комунікабельність|Communication skills
Кандидатів на старті|Early-career candidates
Компаній на платформі|Companies on the platform
Опублікованих вакансій|Published jobs
Відгуків щохвилини|Applications every minute
Нових вакансій щомісяця|New jobs every month
Можливість шукати роботу|Chance to look for work
Твій шлях — наша місія.|Your path is our mission.
Пошук роботи — це не лише резюме, вакансії та співбесіди. Це пошук місця, де тебе почують, оцінять і дадуть можливість розвиватися.|Job hunting is more than resumes, vacancies and interviews. It is about finding a place where you are heard, valued and able to grow.
Ми віримо, що з кожним професійним досягненням стоять люди, їхні ідеї, цінності та прагнення. Саме тому прагнемо зробити працевлаштування більш відкритим і людяним.|We believe that behind every professional achievement are people, their ideas, values and ambitions. That is why we want to make hiring more open and human.
Ми допомагаємо компаніям знаходити таланти, а людям — команди, у яких вони зможуть бути собою, зростати та створювати щось більше.|We help companies find talent, and people find teams where they can be themselves, grow and build something bigger.
Твоя наступна можливість починається зі знайомства.|Your next opportunity starts with an introduction.
Знайди|Find
своїх|your
людей|people
Наша історія|Our story
Анна та Єва, засновниці JellyJob|Anna and Yeva, founders of JellyJob
Усе почалося з пошуку роботи.|It all started with a job search.
А закінчилося створенням чогось більшого.|And ended with building something bigger.
Ми просто хотіли знайти свою першу роботу. Але, як виявилося, це було не так просто. Вакансії без досвіду — рідкість, відповіді від роботодавців — ще більша рідкість, а серед пропозицій іноді ховається те, чого краще взагалі не знаходити. Знайомо?|We just wanted to find our first job. It turned out not to be so easy. Entry-level jobs are rare, replies from employers are even rarer, and some offers are better never found. Sound familiar?
У якийсь момент ми зрозуміли: проблема не в нас. Просто пошуку роботи давно бракує чогось важливого — чесності, простоти та людяності. Нам захотілося створити місце, де знайти роботу було б не випробуванням, а початком чогось хорошого.|At some point we realized the problem was not us. Job hunting has long lacked something important: honesty, simplicity and humanity. We wanted to create a place where finding a job is not an ordeal but the start of something good.
Так народився|That is how
— дружній простір для пошуку роботи, де можливості знаходяться ближче, а перший професійний крок стає трохи простішим.|was born — a friendly space for job seekers, where opportunities are closer and the first career step is a little easier.
Спочатку була лише ідея, якою ми поділилися…|At first there was only an idea that we shared…
Читати більше|Read more
Шукаєте працівників?|Looking for employees?
Допомагаємо швидше знаходити людей, які підходять саме ваші компанії.|We help you quickly find people who fit your company.
Ми допомагаємо розкрити сильні сторони вашого бренду роботодавця, залучити зацікавлених кандидатів і знайти фахівців, які поділяють ваші цінності. Завдяки сучасним інструментам підбору та якісній презентації компанії пошук потрібних людей стає простішим та ефективнішим.|We help showcase the strengths of your employer brand, attract interested candidates and find specialists who share your values. Modern hiring tools and a strong company presentation make finding the right people simpler and more effective.
Шукати кандидатів|Find candidates
Шукаєш нову роботу?|Looking for a new job?
Твоя майбутня робота ближче, ніж здається.|Your future job is closer than you think.
Ми знаємо, що пошук роботи може бути непростим. Саме тому допомагаємо знаходити компанії, які відповідають твоїм цінностям, інтересам і професійним амбіціям. Не просто вакансії за досвідом у резюме, а можливості, які справді надихають.|We know job hunting can be hard. That is why we help you find companies that match your values, interests and ambitions. Not just jobs that fit your resume, but opportunities that truly inspire.
Переглянути вакансії|Browse jobs
Футер|Footer
Кандидатам|For candidates
Компанії|Companies
Кар’єрні поради|Career advice
Допомога|Help
Поширені запитання|FAQ
Підтримка|Support
Зворотний зв’язок|Feedback
Контакти|Contacts
Блог|Blog
Політика конфіденційності|Privacy policy
Умови використання|Terms of use
© 2026 JellyJob. Усі права захищені.|© 2026 JellyJob. All rights reserved.
Перегляди анкети|Profile views
Обрані вакансії|Saved jobs
Приховані вакансії|Hidden jobs
Вашу анкету ще не переглядали.|Nobody has viewed your profile yet.
Тут з’являться роботодавці, які відкрили вашу анкету.|Employers who open your profile will appear here.
Ви ще не зберегли жодної вакансії.|You have not saved any jobs yet.
Перегляньте рекомендовані пропозиції або скористайтеся пошуком, щоб знайти роботу, яка вам до душі!|Check the recommended offers or use search to find a job you love!
Ви ще не приховали жодної вакансії.|You have not hidden any jobs yet.
Приховані вакансії з’являться в цьому розділі.|Hidden jobs will appear in this section.
з|of
року на ринку|on the market
з {} року на ринку|on the market since {}
Не вдалося завантажити профіль.|Could not load the profile.
Браузер не дозволив зберегти анкету. Після перезавантаження зміни зникнуть.|Your browser did not allow saving the profile. Changes will be lost after reload.
Ви дійсно хочете видалити анкету?|Do you really want to delete this profile?
Можна завантажити лише PDF-файл.|Only PDF files can be uploaded.
Файл повинен мати формат PDF.|The file must be a PDF.
Файл порожній.|The file is empty.
Максимальний розмір резюме – 5 МБ.|The maximum resume size is 5 MB.
Резюме успішно завантажено.|Resume uploaded successfully.
Файл не є коректним PDF-документом.|The file is not a valid PDF document.
Розмір файлу перевищує допустимі 5 МБ.|The file is larger than 5 MB.
Файл порожній або не був переданий.|The file is empty or was not sent.
Не вдалося завантажити резюме.|Could not upload the resume.
Не вдалося скачати резюме.|Could not download the resume.
Ви дійсно хочете видалити резюме?|Do you really want to delete your resume?
Резюме видалено.|Resume deleted.
Не вдалося видалити резюме.|Could not delete the resume.
Увійти знову|Log in again
Кандидат|Candidate
К|C
Моє резюме (PDF)|My resume (PDF)
· {} МБ|· {} MB
МБ|MB
Скачати|Download
Резюме ще не завантажено. PDF, до 5 МБ.|No resume uploaded yet. PDF, up to 5 MB.
Завантаження...|Loading...
Замінити PDF|Replace PDF
Завантажити PDF|Upload PDF
Меню особистого кабінету|Dashboard menu
Вийти з акаунту|Sign out
Мої анкети|My profiles
Створити анкету|Create profile
У вас ще немає анкет.|You have no profiles yet.
Професійне|Professional
Нова анкета|New profile
Доступно роботодавцям|Visible to employers
Перегляди|Views
Вакансій|Jobs
Прибрати|Remove
Розблокувати|Unblock
Хто ти на|Who are you on
Я — роботодавець|I'm an employer
Хочу знайти крутих людей у свою команду|I want to find great people for my team
Обрати|Choose
Я — працівник|I'm a job seeker
Шукаю роботу та нові можливості|I'm looking for a job and new opportunities
Маєте запитання або пропозиції щодо роботи платформи? Ми будемо раді отримати ваш відгук.|Questions or suggestions about the platform? We would love to hear from you.
Контактні дані команди JellyJob будуть додані після їх узгодження.|Contact details of the JellyJob team will be added once agreed.
Мінімальна зарплата не може бути більшою за максимальну.|The minimum salary cannot exceed the maximum.
Сервер не повернув ID створеної вакансії.|The server did not return the ID of the new job.
Вакансію успішно створено!|Job created successfully!
Не вдалося створити вакансію.|Could not create the job.
Створення вакансії|Create a job
Назва посади:|Job title:
Місто:|City:
Опис вакансії:|Job description:
Мінімальна зарплата:|Minimum salary:
Максимальна зарплата:|Maximum salary:
Валюта:|Currency:
Тип зайнятості:|Employment type:
Часткова зайнятість|Part-time
Контракт|Contract
Стажування|Internship
Формат роботи:|Work format:
В офісі|In office
Віддалено|Remote
Гібридно|Hybrid
Категорія:|Category:
Продажі|Sales
Фінанси|Finance
Дизайн|Design
Медицина|Healthcare
Будівництво|Construction
Сфера послуг|Services
Досвід роботи:|Experience:
Без досвіду|No experience
Навички:|Skills:
Наприклад: C#, SQL, React|For example: C#, SQL, React
Створення...|Creating...
Створити вакансію|Create job
Не вдалося завантажити дані компанії.|Could not load company data.
Дані компанії успішно збережено.|Company data saved.
Не вдалося зберегти дані.|Could not save the data.
Назва компанії *|Company name *
Наприклад, ТОВ «Компанія»|For example, Company LLC
Сфера діяльності|Industry
IT, торгівля, виробництво|IT, trade, manufacturing
Вебсайт|Website
Вкажіть місто|Enter a city
Email для зв’язку|Contact email
Адреса|Address
Вулиця, будинок, офіс|Street, building, office
Контактна особа|Contact person
Ім’я та прізвище|Full name
Кабінет роботодавця|Employer dashboard
WORK.UA / РОБОТОДАВЦЮ|WORK.UA / FOR EMPLOYERS
Керуйте інформацією про компанію та контактними даними.|Manage your company information and contacts.
Редагувати дані|Edit details
Назва вашої компанії|Your company name
Сфера діяльності не вказана|Industry not specified
Профіль компанії|Company profile
Інформація про компанію|About the company
Основні відомості, які бачитимуть кандидати.|Basic details that candidates will see.
Опис компанії|Company description
Розкажіть кандидатам про вашу компанію...|Tell candidates about your company...
/1500 символів|/1500 characters
символів|characters
Зберегти зміни|Save changes
Дані зберігаються у цьому браузері. Для синхронізації між пристроями потрібне підключення серверного API.|Data is stored in this browser. Syncing across devices requires a server API.
← Назад|← Back
Відгуки кандидатів|Candidate applications
Перегляд відгуків на вакансії та робота із заявками кандидатів.|Review job applications and manage candidates.
Нові|New
Відмовлено|Declined
Відгук від|Application from
Переглянути|View
Історія кандидата|Candidate history
За цим фільтром відгуків немає.|No applications match this filter.
Нова Пошта|Nova Poshta
Сільпо|Silpo
Знайди роботу,|Find a job
яка тобі підходить|that suits you
Знайди свою наступну роботу мрії у сфері|Find your next dream job in
маркетинг|marketing
Переглянути компанії|Browse companies
Нарешті пошук роботи, який|Finally, a job search that
працює для тебе|works for you
Шукаєш роботу, яка тобі підходить?|Looking for a job that suits you?
Знайди свій метч!|Find your match!
Розкажи нам про себе та свої побажання, а про все інше подбаємо ми. Отримуй рекомендації вакансій, які справді тобі підходять, — без нескінченного гортання стрічки.|Tell us about yourself and what you want, and we will handle the rest. Get job recommendations that really suit you, with no endless scrolling.
Менеджер із продажів|Sales manager
Hyatt Конкорд Бейні|Hyatt Concord Bainey
ОБ|OB
Олександр Беннет|Oleksandr Bennett
Маркетолог · 3 роки досвіду|Marketer · 3 years of experience
Тебе помітять роботодавці|Employers will notice you
Ваш профіль|Your profile
А що, якби роботодавці самі знаходили тебе?|What if employers found you?
Тепер це можливо!|Now they can!
Заповни свій профіль, щоб роботодавці могли знаходити тебе за навичками, досвідом і побажаннями. А ти тим часом відкривай цікаві вакансії та знаходь роботу, яка тобі підходить.|Fill in your profile so employers can find you by skills, experience and preferences. Meanwhile, explore interesting jobs and find the one that suits you.
Обери компанію, яка|Choose a company that is
створена саме для тебе|made just for you
Пізнайся з компаніями, дізнайся їхню історію, познайомся з командами та відчуй корпоративну культуру. Адже коли знайдеш своє місце — ти одразу це зрозумієш.|Get to know companies, their stories, teams and culture. When you find your place, you will know it right away.
100 000 людей знайшли своє місце.|100,000 people have found their place.
Тепер твоя черга.|Now it's your turn.
Розпочни пошук роботи та знайди компанію, у якій почуватимешся на своєму місці.|Start your search and find a company where you feel you belong.
Команда JellyJob|The JellyJob team
Історія Марії|Maria's story
«Я шукала не просто роботу, а місце, де зможу розвиватися, бути собою та відчувати, що моя думка справді важлива».|“I wasn't just looking for a job, but a place where I could grow, be myself and feel that my opinion really matters.”
Щохвилини|Every minute
На нашому сайті з’являється нова вакансія.|a new job appears on our site.
користувачів знаходять відповідні вакансії вже протягом першого тижня пошуку.|of users find suitable jobs within the first week of searching.
Можливості|Opportunities
Керуй своєю кар’єрою, знаходь вакансії та обирай своє майбутнє.|Manage your career, find jobs and choose your future.
Твій старт|Your start
Не бійся змінювати напрямок і пробувати нове. Знайди вакансію, яка стане початком чогось більшого.|Don't be afraid to change direction and try new things. Find a job that starts something bigger.
Зарплату не вказано|Salary not specified
Формат|Format
Зайнятість|Employment
Досвід|Experience
Місто не вказано|City not specified
Опис відсутній.|No description.
Що ми очікуємо від тебе|What we expect from you
Умови роботи|Working conditions
Відгукнутися|Apply
Згорнути|Collapse
Детальніше|Details
Не вдалося завантажити вакансії|Could not load jobs
Завантаження вакансій...|Loading jobs...
Спробувати ще|Try again
Ви переглянули всі вакансії.|You have seen all jobs.
Вакансій не знайдено.|No jobs found.
Переглянути ще раз|View again
Попередня вакансія|Previous job
В обране|Save to favorites
Подобається|Like
Не подобається|Dislike
Заблокувати анкету|Block
Категорія|Category
Формат роботи|Work format
Посада або компанія|Position or company
Мінімальна зарплата|Minimum salary
Навички через кому|Skills, comma-separated
Сортування|Sort
Найновіші|Newest
Найстаріші|Oldest
Зарплата за спаданням|Salary: high to low
Зарплата за зростанням|Salary: low to high
Знайти|Search
Скинути|Reset
Вхід успішний!|Login successful!
Невідома роль:|Unknown role:
Не вдалося визначити роль користувача|Could not determine the user role
Помилка входу:|Login error:
Не вдалося увійти в акаунт|Could not log in
Вхід у акаунт|Account login
Увійдіть, щоб продовжити|Log in to continue
Пароль|Password
Забули пароль?|Forgot password?
Зачекайте...|Please wait...
Ще не з нами?|Not with us yet?
Тоді саме час це виправити!|Time to fix that!
Створюй акаунт у JellyJob, відкривай цікаві|Create a JellyJob account, explore exciting
вакансії та знаходь можливості, які приведуть|jobs and find opportunities that will lead
тебе до роботи мрії.|you to your dream job.
Зареєструватися|Sign up
Зміни успішно збережено.|Changes saved.
Навігація профілю|Profile navigation
ОСОБИСТИЙ КАБІНЕТ|MY ACCOUNT
Переглядайте та оновлюйте свої особисті дані.|View and update your personal details.
Особисті дані|Personal details
Поля з позначкою * обов’язкові.|Fields marked * are required.
Ім’я *|First name *
Прізвище *|Last name *
Email змінюється через окрему процедуру підтвердження.|Email is changed through a separate confirmation process.
Номер телефону|Phone number
Про себе|About me
Коротко розкажіть про себе…|Briefly tell us about yourself…
/1000 символів|/1000 characters
Ім'я повинно містити щонайменше 2 символи.|First name must be at least 2 characters.
Прізвище повинно містити щонайменше 2 символи.|Last name must be at least 2 characters.
Пароль повинен містити щонайменше 8 символів.|Password must be at least 8 characters.
Паролі не збігаються.|Passwords do not match.
Вкажіть назву компанії.|Enter the company name.
Реєстрацію успішно виконано! Тепер можна увійти.|Registration successful! You can now log in.
Реєстрацію успішно виконано!|Registration successful!
Не вдалося зареєструвати акаунт.|Could not register the account.
Вже маєте акаунт?|Already have an account?
Поверніться до JellyJob та продовжуйте|Come back to JellyJob and keep
користуватися всіма можливостями платформи.|using everything the platform offers.
Реєстрація роботодавця|Employer registration
Реєстрація|Registration
Спочатку заповни основні дані|First fill in the basics
Заверши створення акаунту|Finish creating your account
Основні дані|Basic details
Дані акаунту|Account details
Ім'я|First name
Робочий Email|Work email
Вебсайт компанії (необов'язково)|Company website (optional)
Опис компанії (необов'язково)|Company description (optional)
Підтвердіть пароль|Confirm password
Перейти до входу|Go to login
Не вдалося завантажити вакансію|Could not load the job
Завантаження вакансії...|Loading job...
Вакансію не знайдено.|Job not found.
Повернутися до вакансій|Back to jobs
Від {} {}|From {} {}
До {} {}|Up to {} {}
Від|From
До|Up to
Назад до вакансій|Back to jobs
Зарплата:|Salary:
Досвід:|Experience:
Видалити зі збережених|Remove from saved
Зберегти вакансію|Save job
Опис вакансії|Job description
Навички|Skills
Схожі вакансії|Similar jobs
Схожих вакансій немає|No similar jobs
Знайди своє місце|Find your place
Робота, яка|Work that
надихає|inspires
Відкривай нові можливості та знаходь роботу своєї мрії разом із JellyJob.|Discover new opportunities and find your dream job with JellyJob.
Посада або ключові слова|Position or keywords
Створити акаунт|Create account
Твоя наступна можливість починається тут|Your next opportunity starts here
JellyJob допомагає кандидатам знаходити роботу, а роботодавцям – талановитих людей.|JellyJob helps candidates find work and employers find talented people.
Усього вакансій|Total jobs
На модерації|In moderation
Користувачі|Users
пн|Mon
вт|Tue
ср|Wed
чт|Thu
пт|Fri
сб|Sat
нд|Sun
Дата невідома|Unknown date
Щойно|Just now
{} хв тому|{} min ago
{} год тому|{} h ago
{} дн тому|{} d ago
хв тому|min ago
год тому|h ago
дн тому|d ago
Активність за тиждень|Weekly activity
Не вдалося завантажити адміністративну панель.|Could not load the admin panel.
Завантаження адміністративної панелі...|Loading admin panel...
Спробувати ще раз|Try again
Адміністратор|Administrator
Панель|Dashboard
Вакансії на модерацію|Jobs for moderation
Резюме|Resumes
Категорії|Categories
Статистика|Statistics
Вийти|Log out
Адміністративна панель|Admin panel
Створення звітів ще не реалізовано|Reports are not implemented yet
Створити звіт|Create report
Вакансій поки немає.|No jobs yet.
Компанія|Company
Статус|Status
Без назви|Untitled
Компанія не вказана|Company not specified
Перевірити|Review
Переглянути всі|View all
Остання активність|Recent activity
Активність поки відсутня.|No activity yet.
Тип дії: {}|Action type: {}
Тип дії:|Action type:
Дія в системі|System action
Схвалено|Approved
Не вдалося завантажити вакансії.|Could not load jobs.
Дата подачі|Submitted
Показано|Showing
Показано {}–{} з {}|Showing {}–{} of {}
Попередня сторінка|Previous page
Наступна сторінка|Next page
Не вдалося завантажити вакансію.|Could not load the job.
Не вказано ID вакансії.|Job ID is missing.
Вкажіть коментар для роботодавця.|Enter a comment for the employer.
Вакансію схвалено.|Job approved.
Вакансію відхилено.|Job rejected.
Вакансію повернуто на доопрацювання.|Job returned for revision.
Не вдалося виконати дію.|Could not complete the action.
Перевірка вакансії|Job review
Перегляньте деталі вакансії та прийміть рішення.|Check the job details and make a decision.
Назад до модерації|Back to moderation
Опубліковано {}|Published {}
Створено {}|Created {}
Опубліковано|Published
Створено|Created
Вакансія без назви|Untitled job
Опис не додано.|No description added.
Контакти не вказано.|No contacts specified.
Інформація роботодавця|Employer information
Опис компанії не вказано.|No company description.
Галузь|Industry
Локація|Location
Сайт|Website
Коментар модератора|Moderator comment
Додайте внутрішній коментар (наприклад, причину відхилення або нотатки для команди)...|Add an internal comment (e.g. the rejection reason or notes for the team)...
Попередній коментар:|Previous comment:
Попросити уточнення|Request clarification
Відхилити|Reject
Схвалити|Approve
Сервіс|Service
Гібрид|Hybrid
Чернетка|Draft
Опублікована|Published
Закрита|Closed
Очікує|Pending
Відхилена|Rejected
Невідомо|Unknown
Статус {}|Status {}
VITE_API_URL не налаштовано|VITE_API_URL is not configured
Неправильно заповнені дані|Invalid data
Необхідно увійти в акаунт|You need to log in
У вас немає доступу до цієї дії|You do not have access to this action
Запитаний ресурс не знайдено|The requested resource was not found
Виник конфлікт даних|A data conflict occurred
Не вдалося обробити надіслані дані|Could not process the data sent
Внутрішня помилка сервера|Internal server error
Сервер тимчасово недоступний|The server is temporarily unavailable
Сервіс тимчасово недоступний|The service is temporarily unavailable
Сталася невідома помилка|An unknown error occurred
Не вдалося підключитися до сервера. Перевірте інтернет-з’єднання|Could not connect to the server. Check your internet connection
Сервер не повернув access token.|The server did not return an access token.
Підтвердження електронної пошти не реалізовано в backend.|Email verification is not implemented in the backend.
Повторне надсилання листа не реалізовано в backend.|Resending the email is not implemented in the backend.
Не вдалося завантажити резюме|Could not load the resume
Не вдалося скачати резюме|Could not download the resume
`;

export default Object.fromEntries(
  pairs.trim().split('\n').map((line) => line.split('|'))
);
