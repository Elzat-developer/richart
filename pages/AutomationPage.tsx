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

const AutomationPage: React.FC = () => {
	const outletContext = useOutletContext<OutletContextType | undefined>();
	const [company, setCompany] = useState<CompanyDto | null>(outletContext?.company ?? null);
	const [richArtLogoFailed, setRichArtLogoFailed] = useState(false);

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

	const automationFeatures = [
		{
			title: 'Чат-боты 24/7',
			subtitle: 'WhatsApp • Telegram • Instagram',
			description:
				'Умные боты принимают заявки круглосуточно, консультируют клиентов по меню или каталогу, оформляют бронирование и мгновенно передают заказы менеджерам без потерь.',
			accent: 'emerald',
			icon: (
				<svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2}
						d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
					/>
				</svg>
			),
		},
		{
			title: 'Онлайн CRM-сайты',
			subtitle: 'Продающий сайт + управление клиентами',
			description:
				'Разрабатываем современные веб-платформы со встроенной CRM-системой: база клиентов, воронка продаж, история всех обращений и контроль работы отдела продаж в одном окне.',
			accent: 'blue',
			icon: (
				<svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2}
						d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
					/>
				</svg>
			),
		},
		{
			title: 'Онлайн заказы',
			subtitle: 'Витрина • QR-меню • Доставка',
			description:
				'Удобная система приёма онлайн-заказов с сайта, смартфона или QR-кода: автоматический расчёт стоимости, онлайн-оплата, управление доставкой и отслеживание статуса заказа.',
			accent: 'teal',
			icon: (
				<svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2}
						d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
					/>
				</svg>
			),
		},
		{
			title: 'Кассовый учёт и склад',
			subtitle: 'POS-система • Склад • Техкарты',
			description:
				'Полная прозрачность финансов и товарных запасов: автоматизация кассы, калькуляция и списание продуктов по техкартам, инвентаризация, контроль смен и интеграция с оплатами.',
			accent: 'amber',
			icon: (
				<svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2}
						d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
					/>
				</svg>
			),
		},
		{
			title: 'Глубокая аналитика',
			subtitle: 'Отчёты и дашборды в реальном времени',
			description:
				'Наглядная аналитика выручки, чистой прибыли, среднего чека, маржинальности позиций и KPI сотрудников. Контролируйте показатели бизнеса в реальном времени с любого устройства.',
			accent: 'indigo',
			icon: (
				<svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2}
						d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
					/>
				</svg>
			),
		},
		{
			title: 'Умные уведомления',
			subtitle: 'Мгновенные оповещения и рассылки',
			description:
				'Автоматические уведомления в WhatsApp, Telegram и Push: руководителю — о дневной выручке и остатках на складе, персоналу — о новых заказах, клиентам — о готовности и акциях.',
			accent: 'purple',
			icon: (
				<svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2}
						d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
					/>
				</svg>
			),
		},
	];

	const getAccentClasses = (accent: string) => {
		switch (accent) {
			case 'blue':
				return {
					iconBg: 'bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white',
					badge: 'text-blue-600 bg-blue-50',
					border: 'hover:border-blue-300',
				};
			case 'teal':
				return {
					iconBg: 'bg-teal-100 text-teal-600 group-hover:bg-teal-600 group-hover:text-white',
					badge: 'text-teal-700 bg-teal-50',
					border: 'hover:border-teal-300',
				};
			case 'amber':
				return {
					iconBg: 'bg-amber-100 text-amber-600 group-hover:bg-amber-600 group-hover:text-white',
					badge: 'text-amber-700 bg-amber-50',
					border: 'hover:border-amber-300',
				};
			case 'indigo':
				return {
					iconBg: 'bg-indigo-100 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white',
					badge: 'text-indigo-600 bg-indigo-50',
					border: 'hover:border-indigo-300',
				};
			case 'purple':
				return {
					iconBg: 'bg-purple-100 text-purple-600 group-hover:bg-purple-600 group-hover:text-white',
					badge: 'text-purple-600 bg-purple-50',
					border: 'hover:border-purple-300',
				};
			default:
				return {
					iconBg: 'bg-emerald-100 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white',
					badge: 'text-emerald-700 bg-emerald-50',
					border: 'hover:border-emerald-300',
				};
		}
	};

	const aiCapabilities = [
		{
			title: 'ИИ-ассистенты и умные продажи',
			description:
				'Нейросетевые консультанты общаются с клиентами как живые эксперты на русском и казахском языках: подбирают позиции, предлагают допродажи и доводят диалог до оплаты 24/7.',
		},
		{
			title: 'Прогнозирование спроса и закупок',
			description:
				'Искусственный интеллект анализирует историю продаж, сезонность и тренды, помогая заранее планировать закуп сырья и товаров без излишков и списаний.',
		},
		{
			title: 'Автоматизация рутины и контроля',
			description:
				'Автоматическая обработка входящих заявок, формирование коммерческих предложений и сводных отчётов, анализ отзывов клиентов и контроль стандартов обслуживания.',
		},
	];

	const steps = [
		{
			step: '01',
			title: 'Аудит процессов',
			description: 'Изучаем специфику вашего заведения, магазина или предприятия и подбираем оптимальную архитектуру решений.',
		},
		{
			step: '02',
			title: 'Разработка и настройка',
			description: 'Создаём CRM-сайт, чат-ботов, настраиваем онлайн-заказы, кассовый учёт, аналитику и систему уведомлений.',
		},
		{
			step: '03',
			title: 'Интеграция ИИ',
			description: 'Обучаем искусственный интеллект на данных вашего бизнеса и подключаем его к каналам продаж и учёта.',
		},
		{
			step: '04',
			title: 'Запуск под ключ',
			description: 'Обучаем команду, тестируем все сценарии в работе и обеспечиваем надёжную техническую поддержку.',
		},
	];

	return (
		<div className="min-h-screen bg-gray-50">
			{/* Hero & Partnership Banner */}
			<section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-16 lg:py-24">
				{/* Decorative glows */}
				<div className="absolute -top-24 -left-24 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
				<div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

				<div className="container mx-auto px-4 relative z-10">
					<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
						{/* Left Column: Main Pitch */}
						<div className="lg:col-span-7 text-center lg:text-left">
							<div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs sm:text-sm font-semibold mb-6">
								<span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
								IT-решения и искусственный интеллект под ключ
							</div>

							<h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-6">
								Полная{' '}
								<span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-blue-400">
									автоматизация бизнеса
								</span>{' '}
								с помощью IT и ИИ
							</h1>

							<p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0">
								Внедряем современные цифровые технологии для роста вашей прибыли: чат-боты, онлайн CRM-сайты, приём онлайн-заказов, кассовый учёт, сквозная аналитика, мгновенные уведомления и интеграция искусственного интеллекта.
							</p>

							<div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
								<a
									href="https://wa.me/77077069899?text=Здравствуйте!%20Интересует%20автоматизация%20бизнеса%20под%20ключ%20совместно%20с%20Make%20IT"
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white px-8 py-4 rounded-xl font-bold text-base sm:text-lg shadow-xl transition-all transform hover:-translate-y-0.5"
								>
									<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
										<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
									</svg>
									Заказать автоматизацию под ключ
								</a>
								<a
									href="tel:+77077069899"
									className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white px-8 py-4 rounded-xl font-semibold text-base sm:text-lg backdrop-blur-sm transition-all"
								>
									<svg className="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
										<path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
									</svg>
									{company?.phone || '+7 707 706 9899'}
								</a>
							</div>
						</div>

						{/* Right Column: RichART x Make IT Partnership Card */}
						<div className="lg:col-span-5">
							<div className="bg-slate-800/80 backdrop-blur-md border border-slate-700 rounded-3xl p-6 sm:p-8 shadow-2xl relative">
								<div className="text-center mb-6">
									<span className="inline-block px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
										Стратегическое партнёрство
									</span>
								</div>

								{/* Dual Logos Showcase */}
								<div className="flex items-center justify-center gap-3 sm:gap-5 mb-6">
									{/* RichART Logo */}
									<div className="flex-1 flex flex-col items-center">
										<div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-slate-900 border border-slate-700 shadow-lg flex items-center justify-center p-3">
											<img
												src={richArtLogoSrc}
												alt={company?.name || 'RichART'}
												className="max-w-full max-h-full object-contain rounded-lg"
												onError={() => setRichArtLogoFailed(true)}
											/>
										</div>
										<span className="mt-3 font-bold text-white text-sm sm:text-base">
											RichART
										</span>
										<span className="text-xs text-gray-400">Оснащение бизнеса</span>
									</div>

									{/* Connector Symbol */}
									<div className="flex flex-col items-center justify-center">
										<div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-gradient-to-r from-emerald-500 to-blue-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
											×
										</div>
									</div>

									{/* Make IT Logo */}
									<div className="flex-1 flex flex-col items-center">
										<div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-white border border-gray-200 shadow-lg flex items-center justify-center p-3">
											<img
												src="/images/make-it-logo.png"
												alt="Make IT — Автоматизация бизнеса"
												className="max-w-full max-h-full object-contain"
											/>
										</div>
										<span className="mt-3 font-bold text-white text-sm sm:text-base">
											Make IT
										</span>
										<span className="text-xs text-emerald-400">IT &amp; AI разработка</span>
									</div>
								</div>

								<div className="bg-slate-900/70 rounded-2xl p-5 border border-slate-700/80 text-center">
									<h2 className="text-lg sm:text-xl font-bold text-white mb-2">
										Сотрудничаем с компанией Make IT
									</h2>
									<p className="text-sm text-gray-300 leading-relaxed">
										Совместно с нашим технологическим партнёром <strong className="text-white">Make IT</strong> мы выполняем <strong className="text-emerald-400">полную автоматизацию вашего бизнеса под ключ</strong> — от оснащения оборудованием до запуска единой IT-экосистемы и искусственного интеллекта.
									</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Core IT Automation Directions */}
			<section className="py-20 bg-gray-50">
				<div className="container mx-auto px-4">
					<div className="max-w-3xl mx-auto text-center mb-16">
						<span className="text-emerald-600 font-bold text-sm uppercase tracking-wider">
							Комплексные IT-технологии
						</span>
						<h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2 mb-4">
							Что включает автоматизация вашего бизнеса
						</h2>
						<div className="w-24 h-1 bg-emerald-600 mx-auto mb-6" />
						<p className="text-lg text-gray-600 leading-relaxed">
							Объединяем продажи, кассу, склад, сайт, мессенджеры и аналитику в единую цифровую систему, которая работает без сбоев и экономит время вашей команды.
						</p>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
						{automationFeatures.map((feature, idx) => {
							const colors = getAccentClasses(feature.accent);
							return (
								<div
									key={idx}
									className={`group bg-white rounded-2xl p-8 shadow-md hover:shadow-xl border border-gray-100 ${colors.border} transition-all duration-300 flex flex-col`}
								>
									<div className="flex items-start justify-between gap-4 mb-6">
										<div
											className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors duration-300 ${colors.iconBg}`}
										>
											{feature.icon}
										</div>
										<span
											className={`text-xs font-semibold px-3 py-1 rounded-full ${colors.badge}`}
										>
											{feature.subtitle}
										</span>
									</div>
									<h3 className="text-xl font-bold text-gray-900 mb-3">
										{feature.title}
									</h3>
									<p className="text-gray-600 leading-relaxed flex-grow">
										{feature.description}
									</p>
								</div>
							);
						})}
					</div>
				</div>
			</section>

			{/* Artificial Intelligence Integration Section */}
			<section className="py-20 bg-white border-y border-gray-100">
				<div className="container mx-auto px-4">
					<div className="max-w-6xl mx-auto bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 rounded-3xl p-8 sm:p-12 lg:p-16 text-white shadow-2xl relative overflow-hidden">
						<div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
						<div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

						<div className="relative z-10">
							<div className="max-w-3xl mb-12">
								<div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs font-semibold uppercase tracking-wider mb-4">
									<svg className="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
										<path d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" />
									</svg>
									Artificial Intelligence (AI)
								</div>
								<h2 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight">
									Интеграция искусственного интеллекта в ваш бизнес
								</h2>
								<p className="text-gray-300 text-lg leading-relaxed">
									Выведите сервис и управление на новый уровень. Специалисты <strong className="text-white">Make IT</strong> внедряют современные ИИ-решения напрямую в ваши чаты, CRM, сайт и аналитику.
								</p>
							</div>

							<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
								{aiCapabilities.map((item, index) => (
									<div
										key={index}
										className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-6 backdrop-blur-sm transition-colors"
									>
										<div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center font-bold mb-4">
											AI
										</div>
										<h3 className="text-lg font-bold text-white mb-2">
											{item.title}
										</h3>
										<p className="text-gray-300 text-sm leading-relaxed">
											{item.description}
										</p>
									</div>
								))}
							</div>

							<div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-6 border-t border-white/10">
								<p className="text-sm sm:text-base text-gray-300 text-center sm:text-left">
									Хотите узнать, как искусственный интеллект увеличит продажи и сократит издержки именно в вашей нише?
								</p>
								<a
									href="https://wa.me/77077069899?text=Здравствуйте!%20Хочу%20интегрировать%20искусственный%20интеллект%20и%20автоматизацию%20в%20свой%20бизнес"
									target="_blank"
									rel="noopener noreferrer"
									className="flex-shrink-0 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-7 py-3.5 rounded-xl transition-colors shadow-lg"
								>
									Обсудить внедрение ИИ
								</a>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Turnkey Partnership Explanation & Steps */}
			<section className="py-20 bg-gray-50">
				<div className="container mx-auto px-4">
					<div className="max-w-6xl mx-auto">
						{/* Partnership Highlight Strip */}
						<div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8 lg:p-12 mb-16">
							<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
								<div className="lg:col-span-5 flex items-center justify-center gap-4 sm:gap-6">
									<div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-slate-900 flex items-center justify-center p-3 shadow-md">
										<img
											src={richArtLogoSrc}
											alt="RichART"
											className="max-w-full max-h-full object-contain rounded-lg"
											onError={() => setRichArtLogoFailed(true)}
										/>
									</div>
									<div className="text-2xl font-extrabold text-emerald-600">+</div>
									<div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gray-50 border border-gray-200 flex items-center justify-center p-3 shadow-md">
										<img
											src="/images/make-it-logo.png"
											alt="Make IT"
											className="max-w-full max-h-full object-contain"
										/>
									</div>
								</div>

								<div className="lg:col-span-7 text-center lg:text-left">
									<h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
										RichART и Make IT — готовый бизнес под ключ в одном месте
									</h2>
									<p className="text-gray-600 leading-relaxed mb-4">
										Открываете кафе, ресторан, магазин или модернизируете действующее предприятие? Вам больше не нужно искать десятки разных подрядчиков.
									</p>
									<p className="text-gray-600 leading-relaxed">
										<strong className="text-gray-900">RichART</strong> обеспечивает профессиональное проектирование и поставку оборудования, а команда <strong className="text-gray-900">Make IT</strong> выстраивает всю IT-инфраструктуру: от кассового учёта и CRM-сайта до чат-ботов, аналитики и искусственного интеллекта.
									</p>
								</div>
							</div>
						</div>

						{/* How We Work Steps */}
						<div className="text-center mb-12">
							<h3 className="text-3xl font-bold text-gray-900 mb-4">
								Как проходит автоматизация под ключ
							</h3>
							<div className="w-24 h-1 bg-emerald-600 mx-auto" />
						</div>

						<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
							{steps.map((item) => (
								<div
									key={item.step}
									className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 relative"
								>
									<div className="text-4xl font-extrabold text-emerald-600/20 mb-3">
										{item.step}
									</div>
									<h4 className="text-lg font-bold text-gray-900 mb-2">
										{item.title}
									</h4>
									<p className="text-gray-600 text-sm leading-relaxed">
										{item.description}
									</p>
								</div>
							))}
						</div>

						{/* Final CTA */}
						<div className="text-center bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-600 rounded-3xl p-8 sm:p-12 text-white shadow-xl">
							<h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
								Готовы автоматизировать свой бизнес под ключ?
							</h2>
							<p className="text-lg sm:text-xl text-emerald-50 mb-8 max-w-3xl mx-auto">
								Оставьте заявку на бесплатную консультацию — мы разберём задачи вашего бизнеса и предложим оптимальное IT- и AI-решение совместно с компанией Make IT
							</p>
							<div className="flex flex-col sm:flex-row gap-4 justify-center">
								<a
									href="https://wa.me/77077069899?text=Здравствуйте!%20Хочу%20получить%20консультацию%20по%20автоматизации%20бизнеса%20под%20ключ%20(RichART%20x%20Make%20IT)"
									target="_blank"
									rel="noopener noreferrer"
									className="bg-white text-emerald-700 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 shadow-lg"
								>
									Написать в WhatsApp
								</a>
								<a
									href="tel:+77077069899"
									className="bg-slate-900/40 hover:bg-slate-900/60 border border-white/30 text-white px-8 py-4 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
								>
									Позвонить сейчас
								</a>
								<Link
									to="/catalog"
									className="bg-emerald-800/50 hover:bg-emerald-800/70 text-white px-8 py-4 rounded-xl font-semibold transition-colors flex items-center justify-center"
								>
									Каталог оборудования
								</Link>
							</div>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
};

export default AutomationPage;
