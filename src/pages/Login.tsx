import {
	IonButton,
	IonCard,
	IonCardContent,
	IonCol,
	IonContent,
	IonFooter,
	IonGrid,
	IonHeader,
	IonIcon,
	IonInput,
	IonPage,
	IonRow,
	IonSpinner,
	IonTitle,
	IonToolbar,
	useIonLoading,
	useIonRouter,
} from '@ionic/react';
import React, { useEffect, useState } from 'react';
import { logInOutline, personCircleOutline } from 'ionicons/icons';
import logo from '../assets/logo.png';
import Intro from '../components/Intro';
import { Preferences } from '@capacitor/preferences';
const INTRO_KEY = 'intro-seen';

const Register: React.FC = () => {
	const [introSeen, setIntroSeen] = useState(false);
	const [loadingIntro, setLoadingIntro] = useState(true);
	const router = useIonRouter();
	const [present, dismiss] = useIonLoading();
	useEffect(() => {
		const checkStorage = async () => {
			try {
				const seen = await Preferences.get({ key: INTRO_KEY });
				setIntroSeen(seen.value === 'true');
			} finally {
				setLoadingIntro(false);
			}
		};
		checkStorage();
	}, []);
	const doLogin = async (event: any) => {
		event?.preventDefault();
		await present('Logging in...');
		setTimeout(async () => {
			dismiss();
			router.push('/app', 'root');
		}, 2000);
	};
	const finishIntro = async () => {
		await Preferences.set({ key: INTRO_KEY, value: 'true' });
		setIntroSeen(true);
	}; // Avoid flicker while loading storage
	if (loadingIntro) {
		return (
			<IonPage>
				<IonContent className="ion-padding ion-text-center">
					<IonSpinner name="crescent" />
				</IonContent>
			</IonPage>
		);
	}
	return (
		<>
			{!introSeen ? (
				<div>
					<Intro onFinish={finishIntro} />
				</div>
			) : (
				<IonPage>
					<IonHeader>
						<IonToolbar color={'dark'}>
							<IonTitle>My Title in Header</IonTitle>
						</IonToolbar>
					</IonHeader>

					<IonContent
						className="ion-padding"
						scrollY={false}>
						<IonGrid fixed>
							<IonRow className="ion-justify-content-center">
								<IonCol
									size="12"
									sizeMd="8"
									sizeLg="6"
									sizeXl="4">
									<div className="ion-text-center ion-padding">
										<img
											src={logo}
											alt="logo"
											width={'50%'}
										/>
									</div>
								</IonCol>
							</IonRow>
							<IonRow className="ion-justify-content-center">
								<IonCol
									size="12"
									sizeMd="8"
									sizeLg="6"
									sizeXl="4">
									<IonCard>
										<IonCardContent>
											<form onSubmit={doLogin}>
												<IonInput
													label="Email"
													labelPlacement="floating"
													type="email"
													fill="outline"
													placeholder="sample@email.com"></IonInput>
												<IonInput
													label="Password"
													labelPlacement="floating"
													type="password"
													fill="outline"
													className="ion-margin-top"></IonInput>
												<IonButton
													type="submit"
													expand="block"
													className="ion-margin-top"
													color={'success'}>
													Login
													<IonIcon
														icon={logInOutline}
														slot=""
													/>
												</IonButton>{' '}
												<IonButton
													type="button"
													expand="block"
													className="ion-margin-top"
													color={'primary'}
													routerLink="/register">
													Create Account{' '}
													<IonIcon
														icon={personCircleOutline}
														slot=""
													/>
												</IonButton>
											</form>
										</IonCardContent>
									</IonCard>
								</IonCol>
							</IonRow>
						</IonGrid>
					</IonContent>

					<IonFooter>
						<IonToolbar>asd</IonToolbar>
					</IonFooter>
				</IonPage>
			)}
		</>
	);
};

export default Register;
