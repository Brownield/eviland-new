'use client'

import { openGiftCodeModal } from '@/app/(common)/_modals/GiftCode/model'
import { AnimatedDiv } from '@/app/_components/AnimatedDiv'
import { Property } from '@/app/_components/Property'
import { useLoad } from '@/app/lib/hooks'
import { decl } from '@/app/lib/string/decl'
import { $common } from '@/app/model'
import { useUnit } from 'effector-react'
import Link from 'next/link'
import { AccountHeader } from './components/AccountHeader'
import { accountQuery } from './model'
import s from './page.module.css'

export default function MainAccountPage() {
	useLoad(accountQuery)

	const { session } = useUnit($common)
	const { data } = useUnit(accountQuery)
	const giftCode = useUnit(openGiftCodeModal)

	return (
		data && (
			<AnimatedDiv>
				{/* <AccountHeader /> */}

				<div className={s.main}>
					<div className={s.content}>
						<h3>Финансы</h3>
						<div className={s.wrapperFinances}>
							<div className={s.currencyBlock}>
								<p>Ваши монеты</p>
								<h3>{session.coins}</h3>
							</div>
							<div className={s.currencyBlock}>
								<p>Баланс серверов</p>
								<h3>{data.session.coins}</h3>
							</div>
						</div>
						<h3>Основная информация</h3>
						<div>
							<Property
								title='День рождения'
								value={new Date(data.session.userInfo.birthDate).toLocaleString('ru')}
								condition={data.session.userInfo.birthDate}
							/>
							<Property
								title='Ваше имя'
								value={data.session.userInfo.name}
								condition={data.name}
							/>
							<Property title='Дата регистрации' value={new Date(data.session.userInfo.registered).toLocaleString('ru')} />
							<Property title='Роль' value={session.role.displayName} />
							<Property
								title='Наиграно времени'
								value={decl(' час', ' часа', ' часов', data.session.userInfo.online)}
							/>
						</div>
					</div>
					<div className={s.groups}>
						<h2 className={s.title}>Ваши привилегии</h2>
						<p>
							Список ваших привилегий <br /> на всём проекте
						</p>

						<div className={s.groupsContainer}>
							{data.session.groups.map((groups: any) => (
								<div key={groups.name} className={s.groupCard}>
									<h3>
										{groups.name}

										{groups.spaceType == 1
											? ' проекта'
											: groups.spaceType == 2
											? ' на ' + groups.spaceInfo
											: ' на ' +
											  groups.spaceInfo +
											  ' ' +
											  groups.spaceInfo}

										{groups.extendIsReady ? (
											<div className={s.extendSale}>
												<p>-{groups.extendSale} на продление</p>
											</div>
										) : null}
									</h3>
									<p>
										{groups.to ? (
											<>
												Активно с {groups.from} по {groups.to}
											</>
										) : (
											'Вечная привилегия'
										)}
									</p>
									{groups.extendIsReady ? (
										<div className={s.extend} onClick={() => null}>
											<p>Продлить</p>
										</div>
									) : null}
								</div>
							))}
						</div>

						<div className={s.groupsLinks}>
							<Link href='/shop'>Купить группу</Link>
							{data.session?.canEnterGiftCodes ? (
								<p onClick={giftCode}>Ввести код</p>
							) : null}
						</div>
					</div>
				</div>
			</AnimatedDiv>
		)
	)
}
