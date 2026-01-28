import { Camera, CameraResultType } from '@capacitor/camera';
import { Haptics, NotificationType } from '@capacitor/haptics';
import { Preferences } from '@capacitor/preferences';
import {
	IonButton,
	IonButtons,
	IonContent,
	IonHeader,
	IonMenuButton,
	IonPage,
	IonTitle,
	IonToolbar,
} from '@ionic/react';
import React, { useEffect, useState } from 'react';

const Tab1: React.FC = () => {
	const [image, setImage] = useState<any>(null);

	const takePicture = async () => {
		// Ionic Plugin: Camera, access device camera to take pictures
		const image = await Camera.getPhoto({
			quality: 90,
			allowEditing: false,
			resultType: CameraResultType.Base64,
		});
		const img = `data:image/${image.format};base64,${image.base64String}`;
		setImage(img);
		// Ionic Plugin: Key valued pair,a wayto access storage
		await Preferences.set({ key: 'lastImage', value: img });
		console.log('Trigger haptic');
		//Ionic Plugin: Haptics, provide haptic feedback to the user like vibrations etc
		await Haptics.notification({
			type: NotificationType.Success,
		});
		console.log('Haptic done');
	};
	useEffect(() => {
		const loadImage = async () => {
			const result = await Preferences.get({ key: 'lastImage' });
			if (result.value) {
				setImage(result.value);
			}
		};
		loadImage();
	}, []);
	return (
		<IonPage>
			<IonHeader>
				<IonToolbar color={'success'}>
					<IonButtons slot="start">
						<IonMenuButton></IonMenuButton>
					</IonButtons>
					<IonTitle>Capacitor Examples</IonTitle>
				</IonToolbar>
			</IonHeader>
			<IonContent className="ion-padding">
				<IonButton
					className="ion-margin-top"
					onClick={takePicture}
					expand="block">
					Take Picture
				</IonButton>
				<img
					src={image}
					alt=""
				/>
			</IonContent>
		</IonPage>
	);
};

export default Tab1;
