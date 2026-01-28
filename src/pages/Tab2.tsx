import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import {
	IonContent,
	IonInput,
	IonButton,
	IonButtons,
	IonHeader,
	IonMenuButton,
	IonTitle,
	IonToolbar,
	IonPage,
} from '@ionic/react';
import { useState, useEffect } from 'react';

const FILE_NAME = 'note.txt';

const FileDemo: React.FC = () => {
	const [text, setText] = useState('');
	const [loadedText, setLoadedText] = useState('');

	// read file on load
	useEffect(() => {
		const loadFile = async () => {
			try {
				const file = await Filesystem.readFile({
					path: FILE_NAME,
					directory: Directory.Data,
					encoding: Encoding.UTF8,
				});
				let data: string;
				if (typeof file.data === 'string') {
					data = file.data;
				} else {
					// file.data can be a Blob on some platforms; convert it to string
					data = await file.data.text();
				}
				setLoadedText(data);
			} catch {
				// file does not exist yet
			}
		};

		loadFile();
	}, []);

	const saveFile = async () => {
		await Filesystem.writeFile({
			path: FILE_NAME,
			data: text,
			directory: Directory.Data,
			encoding: Encoding.UTF8,
		});

		setLoadedText(text);
	};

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
				<IonInput
					value={text}
					placeholder="Type something..."
					onIonInput={e => setText(e.detail.value ?? '')}
				/>

				<IonButton
					expand="block"
					onClick={saveFile}>
					Save to filesystem
				</IonButton>

				<p>
					<strong>Saved file content:</strong>
					<br />
					{loadedText || '(nothing yet)'}
				</p>
			</IonContent>
		</IonPage>
	);
};

export default FileDemo;
