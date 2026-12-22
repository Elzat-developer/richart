import React, { useEffect, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { buildUrl } from '../config/api';
import { ApiService } from '../services/api';
import { CompanyDto } from '../types';

const getImageUrl = (url: string): string => {
	return buildUrl(url);
};

interface OutletContextType {
	company?: CompanyDto | null;
}

type AiTabKey = 'sales' | 'analytics' | 'routine';
type IndustryTabKey = 'horeca' | 'b2b' | 'production' | 'services';

const AutomationPage: React.FC = () => {
	const outletContext = useOutletContext<OutletContextType | undefined>();
	const [company, setCompany] = useState<CompanyDto | null>(outletContext?.company ?? null);
	const [richArtLogoFailed, setRichArtLogoFailed] = useState(false);
	const [activeAiTab, setActiveAiTab] = useState<AiTabKey>('sales');
	const [activeIndustry, setActiveIndustry] = useState<IndustryTabKey>('horeca');
	const [openFaq, setOpenFaq] = useState<number | null>(0);

	useEffect(() => {
		if (outletContext?.company) {
			setCompany(outletContext.company);
			return;
		}
		let isMounted = true;
		ApiService.getCompany()
			.then((data) => {
				if (isMounted && data) {
					setCompany(data);
				}
			})
			.catch(() => {});
		return () => {
			isMounted = false;
		};
	}, [outletContext?.company]);

	const richArtLogoSrc =
		!richArtLogoFailed && company?.logoUrl
			? getImageUrl(company.logoUrl)
			: '/iconSite/icon.png';

	const phoneDisplay = company?.phone || '+7 707 706 9899';

	const aiScenarios: Record<
		AiTabKey,
		{
			badge: string;
			title: string;
			description: string;
			metrics: string;
			bullets: string[];
			previewType: AiTabKey;
		}
	> = {
		sales: {
			badge: 'WhatsApp • Instagram • Telegram • Сайт',
			title: 'ИИ-продавец и нейро-консультант 24/7',
			description:
				'Обучаем искусственный интеллект на вашем каталоге, меню и прайс-листах. Он отвечает за 2 секунды на русском и казахском языках, консультирует как опытный менеджер, предлагает допродажи и сам заносит заказ в CRM.',
			metrics: '+34% конверсия из переписки в оплату',
			bullets: [
				'Понимает живую речь, голосовые сообщения и фото запросов',
				'Автоматически проверяет наличие товара или свободных столов',
				'Формирует счёт / ссылку на оплату и передаёт заказ в работу',
			],
			previewType: 'sales',
		},
		analytics: {
			badge: 'Умное управление и прогнозирование',
			title: 'ИИ-аналитик для собственника бизнеса',
			description:
				'Нейросеть ежедневно анализирует продажи, маржинальность, остатки на складе и списания. Предупреждает о кассовых разрывах или нехватке ходовых позиций и подсказывает точки роста прибыли.',
			metrics: '-28% издержек и списаний на складе',
			bullets: [
				'Точный прогноз закупок сырья и товаров с учётом сезонности',
				'Выявление нерентабельных позиций и аномальных списаний',
				'Ежедневная сводка с рекомендациями прямо в ваш Telegram / WhatsApp',
			],
			previewType: 'analytics',
		},
		routine: {
			badge: 'Автоматизация отдела продаж и бэк-офиса',
			title: 'Автогенерация КП, документов и контроль качества',
			description:
				'Искусственный интеллект берёт на себя рутину менеджеров: мгновенно собирает коммерческие предложения (PDF / Excel), расшифровывает звонки, заполняет карточки сделок в CRM и контролирует стандарты общения.',
			metrics: 'До 4 часов экономии времени менеджера в день',
			bullets: [
				'Генерация персональных КП и счетов по запросу клиента за секунды',
				'Контроль пропущенных диалогов и оценка качества ответов персонала',
				'Автоматическая сегментация базы и триггерные рассылки',
			],
			previewType: 'routine',
		},
	};

	const industries: Record<
		IndustryTabKey,
		{
			label: string;
			title: string;
			subtitle: string;
			image: string;
			imageCaption: string;
			features: string[];
			waText: string;
		}
	> = {
		horeca: {
			label: 'Кафе и рестораны (HoReCa)',
			title: 'Полная автоматизация ресторана, кофейни или фастфуда',
			subtitle:
				'От профессионального кухонного оборудования RichART до POS-кассы, QR-меню, экрана повара и складского учёта по техкартам от Make IT.',
			image: '/images/automation/pos-horeca.jpg',
			imageCaption: 'POS-терминал, касса и онлайн-учёт для заведений общественного питания',
			features: [
				'Сенсорная POS-касса, быстрый приём оплат и контроль кассовых смен',
				'Электронное QR-меню, сайт доставки и приём онлайн-заказов без комиссий агрегаторов',
				'Автосписание ингредиентов по техкартам, контроль фудкоста и инвентаризация',
				'Чат-бот для бронирования столов, отзывов и программы лояльности гостей',
			],
			waText: 'Здравствуйте! Интересует автоматизация кафе/ресторана под ключ (RichART x Make IT)',
		},
		b2b: {
			label: 'Ритейл, шоурумы и B2B',
			title: 'Онлайн CRM-сайты, витрины и автоматизация оптово-розничных продаж',
			subtitle:
				'Превращаем поток обращений из сайта, WhatsApp и Instagram в системные продажи с прозрачной воронкой, складом и автогенерацией КП.',
			image: '/images/automation/b2b-showroom.jpg',
			imageCaption: 'Цифровой учёт склада, шоурума и B2B-заказов в реальном времени',
			features: [
				'Современный интернет-магазин или B2B-маркетплейс с личным кабинетом и корзиной',
				'Встроенная CRM-система: ни одна заявка из звонков и мессенджеров не теряется',
				'Автоматическое формирование КП (PDF / Excel), накладных и статусов заказа',
				'Синхронизация остатков на складе, цен и уведомлений для менеджеров и клиентов',
			],
			waText: 'Здравствуйте! Интересует CRM-сайт и автоматизация продаж для магазина / B2B (RichART x Make IT)',
		},
		production: {
			label: 'Производство и склады',
			title: 'Учёт сырья, себестоимости, логистики и отгрузок',
			subtitle:
				'Оцифровываем производственные цеха, пекарни, фабрики-кухни (Dark Kitchen) и складские комплексы для полного контроля ресурсов.',
			image: '/images/automation/crm-analytics.jpg',
			imageCaption: 'Сквозная аналитика выработки, себестоимости и отгрузок для руководителя',
			features: [
				'Учёт партий сырья, калькуляция точной себестоимости и контроль остатков',
				'Автоматические уведомления снабженцу при достижении минимального порога запасов',
				'Контроль этапов производства, комплектации заказов и маршрутов доставки',
				'Управленческие дашборды рентабельности и выработки смен в реальном времени',
			],
			waText: 'Здравствуйте! Интересует автоматизация производства и складского учёта (RichART x Make IT)',
		},
		services: {
			label: 'Сфера услуг и сети филиалов',
			title: 'Единое управление филиалами, записью клиентов и аналитикой',
			subtitle:
				'Масштабируйте сеть без хаоса: единая база клиентов, ИИ-администратор 24/7 и сводная финансовая аналитика всех точек в вашем смартфоне.',
			image: '/images/automation/crm-analytics.jpg',
			imageCaption: 'Управление сетью филиалов и аналитика в смартфоне собственника',
			features: [
				'Круглосуточная онлайн-запись и консультация клиентов через ИИ-чат-бота',
				'Автоматические напоминания клиентам в WhatsApp для снижения неявок',
				'Расчёт зарплат, KPI сотрудников и контроль загрузки каждого филиала',
				'Сводный P&L-отчёт, ДДС и аналитика возвращаемости клиентов по всей сети',
			],
			waText: 'Здравствуйте! Интересует автоматизация сферы услуг / сети филиалов (RichART x Make IT)',
		},
	};

	const faqs = [
		{
			q: 'Можно ли заказать как полную автоматизацию с нуля, так и внедрение отдельного модуля (например, чат-бота или CRM-сайта)?',
			a: 'Да. Совместно с командой Make IT мы реализуем как комплексную цифровизацию бизнеса «под ключ» (сайт + CRM + касса + склад + чат-боты + ИИ), так и точечную разработку нужного вам инструмента с интеграцией в ваши текущие процессы.',
		},
		{
			q: 'Как работает сотрудничество RichART и Make IT для заказчика?',
			a: 'Вы получаете принцип «одного окна»: RichART отвечает за проектирование, подбор и поставку профессионального оборудования, а технологический партнёр Make IT выстраивает всю программную часть и ИИ. Оборудование и IT-система сразу настроены друг под друга.',
		},
		{
			q: 'Сложно ли персоналу будет освоить новую систему и кассовый учёт?',
			a: 'Интерфейсы проектируются максимально интуитивными. Перед запуском мы проводим полноценное обучение кассиров, менеджеров и управляющего, передаём понятные видео- и текстовые инструкции, а также сопровождаем команду после старта.',
		},
		{
			q: 'Сколько времени занимает разработка и запуск автоматизации?',
			a: 'Базовый запуск кассового учёта, уведомлений и чат-бота занимает от 5–10 рабочих дней. Индивидуальные онлайн CRM-сайты, B2B-платформы и кастомные ИИ-ассистенты разрабатываются в среднем за 2–5 недель с поэтапной демонстрацией результата.',
		},
	];

	const currentAi = aiScenarios[activeAiTab];
	const currentIndustry = industries[activeIndustry];

	return (
		<div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-emerald-500 selection:text-white">
			{/* =========================================================
			    1. HERO SECTION — Editorial Dark Luxury + Real Photo + UI Overlays
			   ========================================================= */}
			<section className="relative overflow-hidden bg-[#0B1120] text-white pt-12 pb-20 lg:pt-20 lg:pb-28">
				{/* Subtle architectural grid & ambient radial light */}
				<div
					className="absolute inset-0 opacity-[0.07] pointer-events-none"
					style={{
						backgroundImage:
							'linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)',
						backgroundSize: '48px 48px',
					}}
				/>
				<div className="absolute -top-32 -left-24 w-[480px] h-[480px] bg-emerald-500/20 rounded-full blur-[130px] pointer-events-none" />
				<div className="absolute top-1/3 -right-24 w-[460px] h-[460px] bg-blue-600/20 rounded-full blur-[130px] pointer-events-none" />

				<div className="container mx-auto px-4 relative z-10">
					<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
						{/* Left Column: Value Proposition */}
						<div className="lg:col-span-6 text-center lg:text-left">
							<div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.06] border border-white/15 backdrop-blur-md text-emerald-300 text-xs sm:text-sm font-semibold mb-7 shadow-lg">
								<span className="relative flex h-2.5 w-2.5">
									<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
									<span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
								</span>
								<span>Официальная коллаборация • RichART × Make IT</span>
							</div>

							<h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight leading-[1.12] mb-6">
								Автоматизация бизнеса{' '}
								<span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400">
									под ключ
								</span>{' '}
								с помощью IT и ИИ
							</h1>

							<p className="text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0">
								Оцифровываем продажи, сервис и учёт: создаём{' '}
								<strong className="text-white font-semibold">
									чат-ботов, онлайн CRM-сайты, системы онлайн-заказов, кассовый учёт, сквозную аналитику и умные уведомления
								</strong>
								, а также интегрируем{' '}
								<strong className="text-emerald-300 font-semibold">
									искусственный интеллект
								</strong>{' '}
								в процессы вашей компании.
							</p>

							{/* Feature Quick Pills */}
							<div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-9">
								{[
									'Чат-боты 24/7',
									'Онлайн CRM-сайты',
									'Онлайн заказы',
									'Кассовый учёт',
									'Аналитика',
									'Уведомления',
									'Интеграция AI',
								].map((pill) => (
									<span
										key={pill}
										className="px-3.5 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700/80 text-slate-200 text-xs sm:text-sm font-medium"
									>
										{pill}
									</span>
								))}
							</div>

							{/* CTA Buttons */}
							<div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
								<a
									href="https://wa.me/77077069899?text=Здравствуйте!%20Интересует%20автоматизация%20бизнеса%20под%20ключ%20совместно%20с%20Make%20IT"
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 px-8 py-4 rounded-2xl font-extrabold text-base sm:text-lg shadow-xl shadow-emerald-500/20 transition-all duration-200 transform hover:-translate-y-0.5"
								>
									<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
										<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
									</svg>
									Рассчитать проект под ключ
								</a>
								<a
									href="tel:+77077069899"
									className="inline-flex items-center justify-center gap-2.5 bg-white/[0.07] hover:bg-white/[0.14] border border-white/15 text-white px-7 py-4 rounded-2xl font-semibold text-base sm:text-lg backdrop-blur-md transition-all"
								>
									<svg className="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
										<path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
									</svg>
									{phoneDisplay}
								</a>
							</div>
						</div>

						{/* Right Column: Hero Photo Composition + RichART x Make IT Alliance Card */}
						<div className="lg:col-span-6 space-y-5">
							{/* Visual Photo Showcase with Floating Live UI Widgets */}
							<div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl group">
								<img
									src="/images/automation/pos-horeca.jpg"
									alt="Автоматизация бизнеса, POS-касса и аналитика"
									className="w-full h-64 sm:h-80 object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
								/>
								<div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/25 to-transparent" />

								{/* Floating Live Order Pill (Top Right) */}
								<div className="absolute top-4 right-4 bg-slate-900/85 backdrop-blur-md border border-emerald-400/30 rounded-2xl px-4 py-2.5 shadow-xl flex items-center gap-3">
									<div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
										<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
										</svg>
									</div>
									<div className="text-left">
										<div className="text-[11px] text-emerald-300 font-semibold">Онлайн-заказ #1084 • Оплачен</div>
										<div className="text-xs text-white font-bold">CRM + Касса синхронизированы</div>
									</div>
								</div>

								{/* Bottom Overlay Caption */}
								<div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
									<div className="bg-slate-900/80 backdrop-blur-md border border-white/10 rounded-xl px-3.5 py-2 text-xs text-slate-200 flex items-center gap-2">
										<span className="w-2 h-2 rounded-full bg-sky-400" />
										<span>ИИ-ассистент активен 24/7</span>
									</div>
									<div className="bg-emerald-500/90 text-slate-950 font-extrabold rounded-xl px-3.5 py-2 text-xs shadow-lg">
										▲ +38% скорость обслуживания
									</div>
								</div>
							</div>

							{/* Strategic Partnership Card: RichART x Make IT */}
							<div className="bg-gradient-to-br from-slate-800/90 to-slate-900/95 backdrop-blur-xl border border-white/15 rounded-3xl p-5 sm:p-6 shadow-2xl">
								<div className="flex flex-col sm:flex-row items-center gap-5">
									{/* Dual Brand Logos */}
									<div className="flex items-center gap-3 flex-shrink-0">
										<div className="flex flex-col items-center">
											<div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-slate-950 border border-slate-700/80 flex items-center justify-center p-2.5 shadow-inner">
												<img
													src={richArtLogoSrc}
													alt={company?.name || 'RichART'}
													className="max-w-full max-h-full object-contain rounded-lg"
													onError={() => setRichArtLogoFailed(true)}
												/>
											</div>
											<span className="text-[11px] font-bold text-slate-300 mt-1.5">RichART</span>
										</div>

										<div className="w-8 h-8 rounded-full bg-gradient-to-r from-emerald-500 to-sky-500 flex items-center justify-center text-slate-950 font-black text-sm shadow-lg">
											×
										</div>

										<div className="flex flex-col items-center">
											<div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white border border-slate-200 flex items-center justify-center p-2.5 shadow-md">
												<img
													src="/images/make-it-logo.png"
													alt="Make IT — IT & AI партнёр"
													className="max-w-full max-h-full object-contain"
												/>
											</div>
											<span className="text-[11px] font-bold text-emerald-400 mt-1.5">Make IT</span>
										</div>
									</div>

									{/* Partnership Description */}
									<div className="text-center sm:text-left">
										<span className="inline-block text-[11px] font-bold uppercase tracking-wider text-amber-300 bg-amber-500/15 border border-amber-400/30 px-2.5 py-0.5 rounded-md mb-2">
											Технологический альянс
										</span>
										<h2 className="text-base sm:text-lg font-bold text-white mb-1.5">
											Сотрудничаем с IT-компанией Make IT
										</h2>
										<p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
											Выполняем <strong className="text-white">полную автоматизацию бизнеса под ключ</strong>: оснащение профессиональным оборудованием от <strong className="text-white">RichART</strong> + разработка сайтов, CRM, учёта и ИИ от <strong className="text-emerald-300">Make IT</strong>.
										</p>
									</div>
								</div>
							</div>
						</div>
					</div>

					{/* Key Impact Metrics Bar */}
					<div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-14 pt-10 border-t border-white/10">
						{[
							{ value: '24 / 7', label: 'Автоприём заявок и заказов без выходных и потерь клиентов' },
							{ value: '-45%', label: 'Снижение ручной нагрузки на менеджеров и кассиров' },
							{ value: '100%', label: 'Прозрачность кассы, склада и финансов в реальном времени' },
							{ value: 'Под ключ', label: 'От проектирования и железа до запуска CRM и нейросетей' },
						].map((stat, i) => (
							<div
								key={i}
								className="bg-white/[0.04] border border-white/10 rounded-2xl p-5 backdrop-blur-sm"
							>
								<div className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200 mb-1">
									{stat.value}
								</div>
								<div className="text-xs sm:text-sm text-slate-300 leading-snug">{stat.label}</div>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* =========================================================
			    2. ASYMMETRIC BENTO GRID — 6 Core IT Solutions with Live UI Previews
			   ========================================================= */}
			<section className="py-20 lg:py-28 bg-slate-50">
				<div className="container mx-auto px-4">
					<div className="max-w-3xl mx-auto text-center mb-16">
						<span className="inline-block px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs uppercase tracking-wider mb-3">
							Единая цифровая экосистема
						</span>
						<h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-5">
							Все IT-инструменты для роста вашего бизнеса
						</h2>
						<p className="text-lg text-slate-600 leading-relaxed">
							Забудьте о разрозненных таблицах, потерянных сообщениях в WhatsApp и слепом учёте. Мы связываем все каналы продаж и управления в одну понятную систему.
						</p>
					</div>

					<div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-7xl mx-auto">
						{/* BENTO 1 (7 cols): Онлайн CRM-сайты */}
						<div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between">
							<div className="p-7 sm:p-9">
								<div className="flex flex-wrap items-center justify-between gap-3 mb-4">
									<span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 font-bold text-xs uppercase tracking-wide">
										Веб-платформы &amp; CRM
									</span>
									<span className="text-xs text-slate-400 font-medium">Индивидуальная разработка</span>
								</div>
								<h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
									Онлайн CRM-сайты
								</h3>
								<p className="text-slate-600 leading-relaxed">
									Создаём быстрые, современные продающие сайты, B2B-порталы и интернет-магазины со встроенной CRM-системой. Все заявки с сайта, звонков и соцсетей автоматически попадают в воронку продаж с историей каждого клиента и задачами для менеджеров.
								</p>
							</div>

							{/* Visual Preview inside Bento 1 */}
							<div className="px-7 sm:px-9 pb-7 sm:pb-9">
								<div className="relative rounded-2xl overflow-hidden border border-slate-200 h-56 sm:h-64">
									<img
										src="/images/automation/crm-analytics.jpg"
										alt="Онлайн CRM-сайт и управление продажами"
										className="w-full h-full object-cover"
									/>
									<div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/20 to-transparent" />
									<div className="absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-2.5">
										<div className="bg-white/95 backdrop-blur rounded-xl p-2.5 shadow">
											<div className="text-[10px] text-slate-500 font-semibold">Новые лиды</div>
											<div className="text-sm font-extrabold text-slate-900">24 заявки</div>
											<div className="mt-1 h-1.5 w-full bg-blue-100 rounded-full overflow-hidden">
												<div className="h-full w-4/5 bg-blue-600 rounded-full" />
											</div>
										</div>
										<div className="bg-white/95 backdrop-blur rounded-xl p-2.5 shadow">
											<div className="text-[10px] text-slate-500 font-semibold">КП в работе</div>
											<div className="text-sm font-extrabold text-slate-900">1 850 000 ₸</div>
											<div className="mt-1 h-1.5 w-full bg-amber-100 rounded-full overflow-hidden">
												<div className="h-full w-2/3 bg-amber-500 rounded-full" />
											</div>
										</div>
										<div className="bg-white/95 backdrop-blur rounded-xl p-2.5 shadow">
											<div className="text-[10px] text-emerald-700 font-semibold">Оплачено</div>
											<div className="text-sm font-extrabold text-emerald-700">94% в срок</div>
											<div className="mt-1 h-1.5 w-full bg-emerald-100 rounded-full overflow-hidden">
												<div className="h-full w-[94%] bg-emerald-600 rounded-full" />
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>

						{/* BENTO 2 (5 cols): Чат-боты 24/7 — Interactive-looking Live Chat UI */}
						<div className="lg:col-span-5 bg-gradient-to-b from-slate-900 to-slate-950 text-white rounded-3xl border border-slate-800 shadow-lg hover:shadow-2xl transition-all duration-300 p-7 sm:p-9 flex flex-col justify-between">
							<div>
								<div className="flex items-center justify-between gap-2 mb-4">
									<span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold text-xs uppercase tracking-wide">
										WhatsApp • Telegram • Instagram
									</span>
									<span className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold">
										<span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
										Online 24/7
									</span>
								</div>
								<h3 className="text-2xl sm:text-3xl font-extrabold mb-3">
									Чат-боты 24/7
								</h3>
								<p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
									Автоматический приём заказов, расчёт стоимости, запись клиентов, ответы на частые вопросы и мгновенная передача горячих сделок в CRM без участия оператора.
								</p>
							</div>

							{/* Realistic Messenger Mockup */}
							<div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-4 space-y-3">
								<div className="flex items-center justify-between pb-2.5 border-b border-slate-700/70">
									<div className="flex items-center gap-2.5">
										<div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center font-bold text-xs">
											AI
										</div>
										<div>
											<div className="text-xs font-bold text-white">Бот-ассистент Make IT</div>
											<div className="text-[10px] text-emerald-400">отвечает мгновенно</div>
										</div>
									</div>
									<span className="text-[10px] text-slate-400">WhatsApp Business</span>
								</div>

								<div className="flex justify-end">
									<div className="bg-slate-700 text-slate-100 text-xs rounded-2xl rounded-tr-sm px-3.5 py-2.5 max-w-[85%]">
										Здравствуйте! Хочу оформить заказ с доставкой на сегодня и получить счёт.
									</div>
								</div>

								<div className="flex justify-start">
									<div className="bg-emerald-600/90 text-white text-xs rounded-2xl rounded-tl-sm px-3.5 py-2.5 max-w-[88%] shadow">
										Добрый день! Заказ <strong>#419</strong> сформирован ✅ Ссылка на Kaspi-оплату и накладная уже отправлены. Курьер прибудет к 16:30!
									</div>
								</div>
							</div>
						</div>

						{/* BENTO 3 (4 cols): Онлайн заказы */}
						<div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 p-7 flex flex-col justify-between">
							<div>
								<span className="inline-block px-3 py-1 rounded-full bg-teal-50 text-teal-700 font-bold text-xs uppercase tracking-wide mb-4">
									E-Commerce &amp; QR-меню
								</span>
								<h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-3">
									Онлайн заказы
								</h3>
								<p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
									Удобная цифровая витрина и QR-меню для оформления заказов со смартфона или компьютера: корзина, онлайн-оплата, расчёт доставки и трекинг статуса готовности.
								</p>
							</div>

							{/* Live Order Tracker Mini-UI */}
							<div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-4">
								<div className="flex items-center justify-between mb-2">
									<span className="text-xs font-bold text-slate-800">Заказ #2095 • 3 позиции</span>
									<span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-bold text-[11px]">
										Оплачено QR
									</span>
								</div>
								<div className="text-base font-extrabold text-slate-900 mb-3">64 500 ₸</div>
								<div className="grid grid-cols-3 gap-1.5 text-[10px] font-semibold text-center">
									<div className="bg-emerald-600 text-white py-1.5 rounded-lg">1. Принят</div>
									<div className="bg-emerald-600 text-white py-1.5 rounded-lg">2. В работе</div>
									<div className="bg-emerald-100 text-emerald-800 py-1.5 rounded-lg">3. Доставка</div>
								</div>
							</div>
						</div>

						{/* BENTO 4 (4 cols): Кассовый учёт и склад */}
						<div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 p-7 flex flex-col justify-between">
							<div>
								<span className="inline-block px-3 py-1 rounded-full bg-amber-50 text-amber-700 font-bold text-xs uppercase tracking-wide mb-4">
									POS • Склад • Техкарты
								</span>
								<h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-3">
									Кассовый учёт
								</h3>
								<p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
									Автоматизация рабочего места кассира, фискализация, контроль наличных и безналичных оплат, автосписание товаров и ингредиентов со склада в момент продажи.
								</p>
							</div>

							<div className="relative rounded-2xl overflow-hidden h-36 border border-slate-200">
								<img
									src="/images/automation/pos-horeca.jpg"
									alt="Кассовый учёт и POS-система"
									className="w-full h-full object-cover"
								/>
								<div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
								<div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-xs font-semibold">
									<span>Касса + Склад + Эквайринг</span>
									<span className="bg-amber-500 text-slate-950 font-bold px-2 py-0.5 rounded">0% расхождений</span>
								</div>
							</div>
						</div>

						{/* BENTO 5 (4 cols): Умные уведомления */}
						<div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 p-7 flex flex-col justify-between">
							<div>
								<span className="inline-block px-3 py-1 rounded-full bg-purple-50 text-purple-700 font-bold text-xs uppercase tracking-wide mb-4">
									Push • WhatsApp • Telegram
								</span>
								<h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-3">
									Уведомления
								</h3>
								<p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
									Держите руку на пульсе из любой точки мира: мгновенные оповещения о крупных оплатах, закрытии смены, остатках на складе и статусах для ваших покупателей.
								</p>
							</div>

							{/* Stacked Live Notifications Mockup */}
							<div className="space-y-2">
								<div className="flex items-center gap-3 bg-slate-50 border border-slate-200/80 rounded-xl p-2.5">
									<span className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm flex-shrink-0">
										📊
									</span>
									<div className="min-w-0 flex-1">
										<div className="text-xs font-bold text-slate-900 truncate">Закрытие смены: 784 500 ₸</div>
										<div className="text-[11px] text-slate-500 truncate">Чистая прибыль +31% к плану</div>
									</div>
								</div>
								<div className="flex items-center gap-3 bg-slate-50 border border-slate-200/80 rounded-xl p-2.5">
									<span className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-sm flex-shrink-0">
										📦
									</span>
									<div className="min-w-0 flex-1">
										<div className="text-xs font-bold text-slate-900 truncate">Склад: пора пополнить запас</div>
										<div className="text-[11px] text-slate-500 truncate">Автозаявка поставщику готова</div>
									</div>
								</div>
							</div>
						</div>

						{/* BENTO 6 (12 cols wide flagship): Сквозная аналитика */}
						<div className="lg:col-span-12 bg-white rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 p-7 sm:p-10">
							<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
								<div className="lg:col-span-5">
									<span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 font-bold text-xs uppercase tracking-wide mb-4">
										BI-дашборды для руководителя
									</span>
									<h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
										Сквозная финансовая и товарная аналитика
									</h3>
									<p className="text-slate-600 leading-relaxed mb-6">
										Управляйте бизнесом на основе твёрдых цифр, а не догадок. Выручка, маржинальность каждого товара, средний чек, эффективность рекламы и KPI сотрудников собираются в наглядные графики онлайн.
									</p>
									<div className="grid grid-cols-2 gap-3">
										<div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-100">
											<div className="text-xs text-slate-500">Контроль с телефона</div>
											<div className="text-sm font-bold text-slate-900 mt-0.5">iOS / Android / Web</div>
										</div>
										<div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-100">
											<div className="text-xs text-slate-500">Экспорт отчётов</div>
											<div className="text-sm font-bold text-slate-900 mt-0.5">Excel, PDF, 1С / Банки</div>
										</div>
									</div>
								</div>

								{/* Interactive-style SVG Chart Dashboard Card */}
								<div className="lg:col-span-7 bg-slate-900 text-white rounded-2xl p-5 sm:p-6 border border-slate-800 shadow-inner">
									<div className="flex flex-wrap items-center justify-between gap-3 mb-5">
										<div>
											<div className="text-xs text-slate-400">Динамика выручки и заказов (Real-time)</div>
											<div className="text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
												14 820 000 ₸{' '}
												<span className="text-xs font-bold text-emerald-400 bg-emerald-500/15 px-2 py-0.5 rounded-full ml-1">
													▲ +32.6%
												</span>
											</div>
										</div>
										<div className="flex items-center gap-2 text-xs">
											<span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300">День</span>
											<span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300">Неделя</span>
											<span className="px-2.5 py-1 rounded-lg bg-emerald-500 text-slate-950 font-bold">Месяц</span>
										</div>
									</div>

									{/* Clean Crisp SVG Area Chart */}
									<div className="w-full h-36 sm:h-40">
										<svg viewBox="0 0 500 130" className="w-full h-full overflow-visible">
											<defs>
												<linearGradient id="emeraldArea" x1="0" y1="0" x2="0" y2="1">
													<stop offset="0%" stopColor="#10b981" stopOpacity="0.45" />
													<stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
												</linearGradient>
											</defs>
											<line x1="0" y1="25" x2="500" y2="25" stroke="#1e293b" strokeDasharray="4 4" />
											<line x1="0" y1="65" x2="500" y2="65" stroke="#1e293b" strokeDasharray="4 4" />
											<line x1="0" y1="105" x2="500" y2="105" stroke="#1e293b" strokeDasharray="4 4" />
											<path
												d="M0,108 C55,100 85,82 135,86 C185,90 215,54 270,58 C325,62 365,28 420,32 C455,34 478,14 500,10 L500,125 L0,125 Z"
												fill="url(#emeraldArea)"
											/>
											<path
												d="M0,108 C55,100 85,82 135,86 C185,90 215,54 270,58 C325,62 365,28 420,32 C455,34 478,14 500,10"
												fill="none"
												stroke="#34d399"
												strokeWidth="3.5"
												strokeLinecap="round"
											/>
											<circle cx="270" cy="58" r="5" fill="#10b981" stroke="#0f172a" strokeWidth="2" />
											<circle cx="420" cy="32" r="5" fill="#10b981" stroke="#0f172a" strokeWidth="2" />
											<circle cx="500" cy="10" r="6" fill="#34d399" stroke="#ffffff" strokeWidth="2" />
										</svg>
									</div>

									<div className="grid grid-cols-3 gap-3 pt-3 border-t border-slate-800 text-center sm:text-left">
										<div>
											<div className="text-[11px] text-slate-400">Средний чек</div>
											<div className="text-sm sm:text-base font-bold text-white">18 450 ₸</div>
										</div>
										<div>
											<div className="text-[11px] text-slate-400">Повторные заказы</div>
											<div className="text-sm sm:text-base font-bold text-emerald-400">68% клиентов</div>
										</div>
										<div>
											<div className="text-[11px] text-slate-400">Обработка заявки</div>
											<div className="text-sm sm:text-base font-bold text-sky-400">&lt; 15 секунд</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* =========================================================
			    3. ARTIFICIAL INTELLIGENCE (AI) SHOWCASE — Interactive Scenarios + 3D Visual
			   ========================================================= */}
			<section className="py-20 lg:py-28 bg-[#090E1A] text-white relative overflow-hidden">
				<div className="absolute -top-32 right-10 w-96 h-96 bg-indigo-600/20 rounded-full blur-[130px] pointer-events-none" />
				<div className="absolute -bottom-32 left-10 w-96 h-96 bg-emerald-500/15 rounded-full blur-[130px] pointer-events-none" />

				<div className="container mx-auto px-4 relative z-10">
					<div className="max-w-7xl mx-auto">
						<div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
							<div className="lg:col-span-7">
								<div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-4">
									<span>✨ Artificial Intelligence • Новое поколение бизнеса</span>
								</div>
								<h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
									Интегрируем искусственный интеллект в ваш бизнес
								</h2>
							</div>
							<div className="lg:col-span-5">
								<p className="text-slate-300 text-base sm:text-lg leading-relaxed">
									ИИ работает без зарплаты, больничных и выходных: продаёт клиентам в чатах, прогнозирует закупки и освобождает руководителя от операционной рутины.
								</p>
							</div>
						</div>

						{/* Interactive AI Scenario Selector Tabs */}
						<div className="flex flex-wrap gap-3 mb-10">
							{(
								[
									{ id: 'sales', label: '🤖 ИИ-продавец 24/7' },
									{ id: 'analytics', label: '📈 ИИ-аналитик и прогноз закупок' },
									{ id: 'routine', label: '⚡ ИИ-автоматизация КП и рутины' },
								] as { id: AiTabKey; label: string }[]
							).map((tab) => (
								<button
									key={tab.id}
									type="button"
									onClick={() => setActiveAiTab(tab.id)}
									className={`px-5 py-3 rounded-2xl text-sm sm:text-base font-bold transition-all ${
										activeAiTab === tab.id
											? 'bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 shadow-lg shadow-emerald-500/25'
											: 'bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 border border-white/10'
									}`}
								>
									{tab.label}
								</button>
							))}
						</div>

						{/* Active AI Scenario Content + Visual Glass Core */}
						<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white/[0.04] border border-white/10 rounded-3xl p-6 sm:p-10 backdrop-blur-md">
							<div className="lg:col-span-6 flex flex-col justify-between">
								<div>
									<span className="inline-block text-xs font-bold text-emerald-300 uppercase tracking-wider mb-3">
										{currentAi.badge}
									</span>
									<h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
										{currentAi.title}
									</h3>
									<p className="text-slate-300 leading-relaxed mb-6">
										{currentAi.description}
									</p>

									<ul className="space-y-3.5 mb-8">
										{currentAi.bullets.map((b, i) => (
											<li key={i} className="flex items-start gap-3 text-sm sm:text-base text-slate-200">
												<span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0 mt-0.5 font-bold text-xs">
													✓
												</span>
												<span>{b}</span>
											</li>
										))}
									</ul>
								</div>

								<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-white/10">
									<div className="px-4 py-2.5 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 font-bold text-sm">
										Результат: {currentAi.metrics}
									</div>
									<a
										href="https://wa.me/77077069899?text=Здравствуйте!%20Хочу%20внедрить%20искусственный%20интеллект%20в%20свой%20бизнес%20(RichART%20x%20Make%20IT)"
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex items-center justify-center gap-2 bg-white text-slate-950 hover:bg-emerald-300 font-extrabold px-6 py-3 rounded-xl text-sm transition-colors"
									>
										Внедрить ИИ в бизнес →
									</a>
								</div>
							</div>

							{/* Right Visual Panel: AI Glass Core Photo + Simulated Live AI Card */}
							<div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-white/15 min-h-[320px] flex flex-col justify-end p-5 sm:p-6">
								<img
									src="/images/automation/ai-core.jpg"
									alt="Искусственный интеллект для автоматизации бизнеса"
									className="absolute inset-0 w-full h-full object-cover"
								/>
								<div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-slate-950/20" />

								<div className="relative z-10 bg-slate-900/90 backdrop-blur-xl border border-white/15 rounded-2xl p-5 shadow-2xl">
									{currentAi.previewType === 'sales' && (
										<div className="space-y-3">
											<div className="flex items-center justify-between text-xs text-emerald-400 font-bold">
												<span>● Live-диалог ИИ-консультанта</span>
												<span className="text-slate-400">Ответ за 1.4 сек</span>
											</div>
											<div className="bg-slate-800 rounded-xl p-3 text-xs text-slate-200">
												<strong>Клиент:</strong> Подскажите, есть ли холодильный стол 1.5 м и сколько стоит доставка по Алматы?
											</div>
											<div className="bg-emerald-500/20 border border-emerald-400/30 rounded-xl p-3 text-xs text-emerald-100">
												<strong>Make IT AI:</strong> Да, в наличии стол 1500×700 мм из нержавеющей стали AISI 304! Доставка по Алматы сегодня бесплатно. Отправить вам КП в PDF или оформить заказ?
											</div>
										</div>
									)}

									{currentAi.previewType === 'analytics' && (
										<div className="space-y-3">
											<div className="flex items-center justify-between text-xs text-sky-400 font-bold">
												<span>● Ежедневная сводка ИИ-аналитика</span>
												<span className="text-slate-400">Сегодня, 09:00</span>
											</div>
											<div className="grid grid-cols-2 gap-2.5 text-xs">
												<div className="bg-slate-800 rounded-xl p-3">
													<div className="text-slate-400">Прогноз спроса на пятницу</div>
													<div className="text-base font-extrabold text-emerald-400 mt-0.5">+42% к среднему</div>
												</div>
												<div className="bg-slate-800 rounded-xl p-3">
													<div className="text-slate-400">Рекомендация ИИ</div>
													<div className="text-xs font-bold text-white mt-0.5">Пополнить 4 позиции на складе</div>
												</div>
											</div>
										</div>
									)}

									{currentAi.previewType === 'routine' && (
										<div className="space-y-2.5">
											<div className="flex items-center justify-between text-xs text-amber-300 font-bold">
												<span>● Автоматическая обработка заявки #892</span>
												<span className="text-emerald-400">Выполнено за 3 сек</span>
											</div>
											<div className="bg-slate-800 rounded-xl p-3 text-xs space-y-1.5 text-slate-200">
												<div>✅ Запрос клиента распознан (12 позиций оборудования)</div>
												<div>✅ Сгенерировано КП в Excel и PDF с фото и ценами</div>
												<div>✅ Сделка создана в CRM, менеджеру отправлено уведомление</div>
											</div>
										</div>
									)}
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* =========================================================
			    4. INDUSTRY SOLUTIONS — Interactive Tabs with Real Commercial Photos
			   ========================================================= */}
			<section className="py-20 lg:py-28 bg-white">
				<div className="container mx-auto px-4">
					<div className="max-w-7xl mx-auto">
						<div className="text-center max-w-3xl mx-auto mb-12">
							<span className="inline-block px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-700 font-bold text-xs uppercase tracking-wider mb-3">
								Отраслевая экспертиза
							</span>
							<h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
								Адаптируем систему под специфику вашего бизнеса
							</h2>
							<p className="text-lg text-slate-600">
								Выберите вашу сферу, чтобы посмотреть, какие задачи решает связка оборудования RichART и IT-разработки Make IT.
							</p>
						</div>

						{/* Industry Selector Buttons */}
						<div className="flex flex-wrap justify-center gap-2.5 sm:gap-3 mb-12">
							{(Object.keys(industries) as IndustryTabKey[]).map((key) => (
								<button
									key={key}
									type="button"
									onClick={() => setActiveIndustry(key)}
									className={`px-5 py-3 rounded-2xl text-sm font-bold transition-all ${
										activeIndustry === key
											? 'bg-slate-900 text-white shadow-lg'
											: 'bg-slate-100 hover:bg-slate-200 text-slate-700'
									}`}
								>
									{industries[key].label}
								</button>
							))}
						</div>

						{/* Selected Industry Showcase Card */}
						<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-slate-50 border border-slate-200/80 rounded-3xl p-6 sm:p-10 lg:p-12">
							<div className="lg:col-span-6">
								<div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200">
									<img
										src={currentIndustry.image}
										alt={currentIndustry.title}
										className="w-full h-64 sm:h-80 lg:h-96 object-cover"
									/>
									<div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
									<div className="absolute bottom-4 left-4 right-4 text-white text-xs sm:text-sm font-medium bg-slate-900/70 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/15">
										{currentIndustry.imageCaption}
									</div>
								</div>
							</div>

							<div className="lg:col-span-6">
								<h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3 leading-tight">
									{currentIndustry.title}
								</h3>
								<p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-7">
									{currentIndustry.subtitle}
								</p>

								<div className="space-y-4 mb-8">
									{currentIndustry.features.map((feat, idx) => (
										<div key={idx} className="flex items-start gap-3.5">
											<div className="w-6 h-6 rounded-lg bg-emerald-600 text-white flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold shadow-sm">
												✓
											</div>
											<p className="text-slate-700 font-medium text-sm sm:text-base leading-snug">
												{feat}
											</p>
										</div>
									))}
								</div>

								<a
									href={`https://wa.me/77077069899?text=${encodeURIComponent(currentIndustry.waText)}`}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-7 py-4 rounded-2xl shadow-lg transition-all"
								>
									<span>Получить решение для этой сферы</span>
									<span>→</span>
								</a>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* =========================================================
			    5. BEFORE / AFTER + RICHART x MAKE IT TURNKEY ALLIANCE
			   ========================================================= */}
			<section className="py-20 lg:py-24 bg-slate-50 border-t border-slate-200/70">
				<div className="container mx-auto px-4">
					<div className="max-w-6xl mx-auto">
						<div className="text-center max-w-3xl mx-auto mb-14">
							<h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
								Как меняется бизнес после внедрения автоматизации
							</h2>
							<p className="text-slate-600 text-lg">
								Сравните привычное ручное управление и работу в единой цифровой системе от RichART и Make IT.
							</p>
						</div>

						<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
							{/* Before Card */}
							<div className="bg-white rounded-3xl p-7 sm:p-9 border border-rose-200/80 shadow-sm">
								<div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-50 text-rose-700 font-bold text-xs uppercase mb-5">
									✕ Без комплексной автоматизации
								</div>
								<ul className="space-y-4 text-slate-600 text-sm sm:text-base">
									<li className="flex items-start gap-3">
										<span className="text-rose-500 font-bold mt-0.5">✕</span>
										<span>Заявки в WhatsApp и Instagram теряются или ждут ответа часами в нерабочее время</span>
									</li>
									<li className="flex items-start gap-3">
										<span className="text-rose-500 font-bold mt-0.5">✕</span>
										<span>Учёт ведётся в блокнотах и разрозненных Excel-файлах — недостачи и списания на складе</span>
									</li>
									<li className="flex items-start gap-3">
										<span className="text-rose-500 font-bold mt-0.5">✕</span>
										<span>Собственник тратит часы на сбор отчётов и не видит реальную чистую прибыль дня</span>
									</li>
									<li className="flex items-start gap-3">
										<span className="text-rose-500 font-bold mt-0.5">✕</span>
										<span>Разные подрядчики на оборудование, кассу, сайт и ботов перекладывают ответственность</span>
									</li>
								</ul>
							</div>

							{/* After Card */}
							<div className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white rounded-3xl p-7 sm:p-9 shadow-xl">
								<div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 text-white font-bold text-xs uppercase mb-5">
									✓ После внедрения RichART × Make IT
								</div>
								<ul className="space-y-4 text-emerald-50 text-sm sm:text-base">
									<li className="flex items-start gap-3">
										<span className="text-white font-extrabold mt-0.5">✓</span>
										<span>Чат-боты и ИИ отвечают клиентам за 2 секунды 24/7, сами принимают заказы и оплаты</span>
									</li>
									<li className="flex items-start gap-3">
										<span className="text-white font-extrabold mt-0.5">✓</span>
										<span>Касса, онлайн-витрина, CRM и склад синхронизированы: точный учёт каждой единицы товара</span>
									</li>
									<li className="flex items-start gap-3">
										<span className="text-white font-extrabold mt-0.5">✓</span>
										<span>Наглядные дашборды прибыли и умные уведомления приходят прямо в смартфон владельца</span>
									</li>
									<li className="flex items-start gap-3">
										<span className="text-white font-extrabold mt-0.5">✓</span>
										<span>Оснащение и IT-система «под ключ» из одних рук с обучением персонала и техподдержкой</span>
									</li>
								</ul>
							</div>
						</div>

						{/* 4-Step Turnkey Process */}
						<div className="bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-12 shadow-sm">
							<div className="text-center mb-10">
								<h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
									4 шага к полной автоматизации под ключ
								</h3>
							</div>
							<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
								{[
									{
										num: '01',
										title: 'Аудит и стратегия',
										desc: 'Разбираем ваши процессы, точки потерь и составляем чёткий план автоматизации и оснащения.',
									},
									{
										num: '02',
										title: 'Разработка и настройка',
										desc: 'Команда Make IT создаёт CRM-сайт, чат-ботов, настраивает кассовый учёт, аналитику и уведомления.',
									},
									{
										num: '03',
										title: 'Внедрение ИИ и железа',
										desc: 'Обучаем нейросети под ваш ассортимент и связываем ПО с торговым и кухонным оборудованием.',
									},
									{
										num: '04',
										title: 'Обучение и поддержка',
										desc: 'Обучаем сотрудников работе в системе, запускаем проект и обеспечиваем сопровождение.',
									},
								].map((step) => (
									<div key={step.num} className="relative p-5 rounded-2xl bg-slate-50 border border-slate-100">
										<div className="text-3xl font-black text-emerald-600 mb-2">{step.num}</div>
										<h4 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h4>
										<p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* =========================================================
			    6. FAQ ACCORDION & FINAL PARTNERSHIP CTA
			   ========================================================= */}
			<section className="py-20 bg-white">
				<div className="container mx-auto px-4">
					<div className="max-w-4xl mx-auto mb-20">
						<div className="text-center mb-10">
							<h2 className="text-3xl font-extrabold text-slate-900">Частые вопросы</h2>
						</div>
						<div className="space-y-3">
							{faqs.map((item, idx) => {
								const isOpen = openFaq === idx;
								return (
									<div
										key={idx}
										className="border border-slate-200 rounded-2xl overflow-hidden transition-colors bg-slate-50/60"
									>
										<button
											type="button"
											onClick={() => setOpenFaq(isOpen ? null : idx)}
											className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left font-bold text-slate-900 hover:text-emerald-700 transition-colors"
										>
											<span className="text-base sm:text-lg">{item.q}</span>
											<span
												className={`w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center flex-shrink-0 transition-transform duration-200 ${
													isOpen ? 'rotate-45 text-emerald-600' : 'text-slate-500'
												}`}
											>
												+
											</span>
										</button>
										{isOpen && (
											<div className="px-5 sm:px-6 pb-6 text-slate-600 leading-relaxed text-sm sm:text-base">
												{item.a}
											</div>
										)}
									</div>
								);
							})}
						</div>
					</div>

					{/* Final Alliance Banner */}
					<div className="max-w-6xl mx-auto bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-8 sm:p-12 lg:p-16 text-white shadow-2xl relative overflow-hidden">
						<div className="absolute -top-24 -right-24 w-80 h-80 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
						<div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
							<div className="lg:col-span-4 flex items-center justify-center gap-4">
								<div className="w-24 h-24 rounded-2xl bg-slate-950 border border-slate-700 p-3 flex items-center justify-center shadow-lg">
									<img
										src={richArtLogoSrc}
										alt="RichART"
										className="max-w-full max-h-full object-contain rounded-lg"
										onError={() => setRichArtLogoFailed(true)}
									/>
								</div>
								<span className="text-2xl font-black text-emerald-400">×</span>
								<div className="w-24 h-24 rounded-2xl bg-white p-3 flex items-center justify-center shadow-lg">
									<img
										src="/images/make-it-logo.png"
										alt="Make IT"
										className="max-w-full max-h-full object-contain"
									/>
								</div>
							</div>

							<div className="lg:col-span-8 text-center lg:text-left">
								<h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold mb-4 leading-tight">
									Запустите автоматизацию вашего бизнеса под ключ с RichART и Make IT
								</h2>
								<p className="text-slate-300 text-base sm:text-lg mb-7 max-w-2xl mx-auto lg:mx-0">
									Напишите нам в WhatsApp или позвоните — бесплатно проведём разбор ваших бизнес-процессов, покажем демо-версии систем и составим персональное предложение.
								</p>
								<div className="flex flex-col sm:flex-row flex-wrap gap-3.5 justify-center lg:justify-start">
									<a
										href="https://wa.me/77077069899?text=Здравствуйте!%20Хочу%20бесплатную%20консультацию%20по%20автоматизации%20бизнеса%20под%20ключ%20(RichART%20x%20Make%20IT)"
										target="_blank"
										rel="noopener noreferrer"
										className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold px-8 py-4 rounded-2xl transition-all shadow-lg shadow-emerald-500/20 text-center"
									>
										Написать в WhatsApp
									</a>
									<a
										href="tel:+77077069899"
										className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-7 py-4 rounded-2xl transition-all text-center"
									>
										Позвонить: {phoneDisplay}
									</a>
									<Link
										to="/categories"
										className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-semibold px-6 py-4 rounded-2xl transition-all text-center"
									>
										Каталог оборудования
									</Link>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
};

export default AutomationPage;
