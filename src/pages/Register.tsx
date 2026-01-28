import {
	IonBackButton,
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
	IonTitle,
	IonToolbar,
	useIonRouter,
} from '@ionic/react';
import { personCircleOutline } from 'ionicons/icons';
import React from 'react';

const Login: React.FC = () => {
	const router = useIonRouter();
	const doRegister = (event: any) => {
		event?.preventDefault();
		console.log('DO Register');
		router.goBack();
	};
	return (
		<IonPage>
			<IonHeader>
				<IonToolbar color={'dark'}>
					<IonButton
						slot="start"
						color="none">
						<IonBackButton defaultHref="/" />
					</IonButton>

					<IonTitle>Create Account</IonTitle>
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
							<IonCard>
								<IonCardContent>
									<form onSubmit={doRegister}>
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
											color={'primary'}>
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
	);
};

export default Login;
