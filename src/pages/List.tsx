import {
	IonAlert,
	IonAvatar,
	IonButton,
	IonButtons,
	IonCard,
	IonCardHeader,
	IonCardSubtitle,
	IonCardTitle,
	IonContent,
	IonDatetime,
	IonFab,
	IonFabButton,
	IonHeader,
	IonIcon,
	IonItem,
	IonMenuButton,
	IonModal,
	IonPage,
	IonRefresher,
	IonRefresherContent,
	IonSearchbar,
	IonSegment,
	IonSegmentButton,
	IonSkeletonText,
	IonTitle,
	IonToast,
	IonToolbar,
	RefresherEventDetail,
	useIonViewDidEnter,
	useIonViewWillEnter,
} from '@ionic/react';
import { addOutline, trashBinOutline } from 'ionicons/icons';
import React, { useCallback, useEffect, useRef, useState } from 'react';

type RandomUser = {
	login: { uuid: string };
	name: { first: string; last: string };
	email: string;
	picture: { thumbnail: string };
};

type RandomUserResponse = {
	results: RandomUser[];
};

const List: React.FC = () => {
	const [loading, setLoading] = useState(true);
	const [users, setUsers] = useState<RandomUser[]>([]);
	const [filteredUsers, setFilteredUsers] = useState<RandomUser[]>([]);
	const [search, setSearch] = useState('');

	const [showClearAlert, setShowClearAlert] = useState(false);
	const [showToast, setShowToast] = useState(false);
	const [selectedUser, setSelectedUser] = useState<RandomUser | null>(null);
	const [activeSegment, setActiveSegment] = useState<any>('details');
	const page = useRef<HTMLElement | null>(null);
	const [presentingElement, setPresentingElement] = useState<
		HTMLElement | undefined
	>(undefined);

	useIonViewDidEnter(() => {
		// page.current is guaranteed to exist here
		if (page.current) setPresentingElement(page.current);
	});

	const modal = useRef<HTMLIonModalElement>(null);
	const cardModal = useRef<HTMLIonModalElement>(null);
	const getUsers = useCallback(async (): Promise<RandomUser[]> => {
		const res = await fetch('https://randomuser.me/api?results=10');
		const data: RandomUserResponse = await res.json();
		return data.results;
	}, []);

	const loadUsers = useCallback(async () => {
		setLoading(true);
		const list = await getUsers();
		setUsers(list);
		setFilteredUsers(list);
		setLoading(false);
	}, [getUsers]);

	useIonViewWillEnter(() => {
		// runs every time the page is about to be shown
		loadUsers();
	});

	const onSearch = (value: string) => {
		setSearch(value);
		const v = value.toLowerCase();

		setFilteredUsers(
			users.filter(
				u =>
					u.name.first.toLowerCase().includes(v)
					|| u.name.last.toLowerCase().includes(v),
			),
		);
	};

	const clearList = () => {
		// open confirm dialog
		setShowClearAlert(true);
	};

	const confirmClear = () => {
		setUsers([]);
		setFilteredUsers([]);
		setSearch('');
		setShowToast(true);
	};

	const doRefresh = async (event: CustomEvent<RefresherEventDetail>) => {
		try {
			await loadUsers();
		} finally {
			event.detail.complete(); // tells Ionic to stop the spinner
		}
	};
	const SkeletonCard = () => (
		<IonCard>
			<IonItem lines="none">
				<IonAvatar slot="start">
					<IonSkeletonText
						animated
						style={{ width: 40, height: 40 }}
					/>
				</IonAvatar>

				<IonCardHeader>
					<IonCardTitle>
						<IonSkeletonText
							animated
							style={{ width: '120px' }}
						/>
					</IonCardTitle>
					<IonCardSubtitle>
						<IonSkeletonText
							animated
							style={{ width: '180px' }}
						/>
					</IonCardSubtitle>
				</IonCardHeader>
			</IonItem>
		</IonCard>
	);

	return (
		<IonPage ref={page}>
			<IonHeader>
				<IonToolbar color="success">
					<IonButtons slot="start">
						<IonMenuButton />
					</IonButtons>

					<IonTitle>Users</IonTitle>

					<IonButtons slot="end">
						<IonButton
							onClick={clearList}
							disabled={loading || users.length === 0}>
							<IonIcon
								slot="icon-only"
								icon={trashBinOutline}
							/>
						</IonButton>
					</IonButtons>
				</IonToolbar>

				<IonToolbar color="success">
					<IonSearchbar
						value={search}
						onIonInput={e => onSearch(e.detail.value ?? '')}
						placeholder="Search users"
						debounce={300}
					/>
				</IonToolbar>
			</IonHeader>

			<IonContent className="ion-padding">
				{/* Pull to refresh */}
				<IonRefresher
					slot="fixed"
					onIonRefresh={doRefresh}>
					<IonRefresherContent />
				</IonRefresher>
				{loading ? (
					<>
						{Array.from({ length: 6 }).map((_, i) => (
							<SkeletonCard key={i} />
						))}
					</>
				) : filteredUsers.length === 0 ? (
					<p>No users found.</p>
				) : (
					filteredUsers.map(user => (
						<IonCard
							key={user.login.uuid}
							onClick={() => setSelectedUser(user)}>
							<IonItem lines="none">
								<IonAvatar slot="start">
									<img
										src={user.picture.thumbnail}
										alt="avatar"
									/>
								</IonAvatar>

								<IonCardHeader>
									<IonCardTitle>
										{user.name.first} {user.name.last}
									</IonCardTitle>
									<IonCardSubtitle>{user.email}</IonCardSubtitle>
								</IonCardHeader>
							</IonItem>
						</IonCard>
					))
				)}
				{/* Confirm delete alert */}
				<IonAlert
					isOpen={showClearAlert}
					onDidDismiss={() => setShowClearAlert(false)}
					header="Delete all users?"
					message="This will clear the list on this device."
					buttons={[
						{
							text: 'Cancel',
							role: 'cancel',
						},
						{
							text: 'Delete',
							role: 'destructive',
							handler: confirmClear,
						},
					]}
				/>
				{/* Toast after delete */}
				<IonToast
					isOpen={showToast}
					onDidDismiss={() => setShowToast(false)}
					message="All users deleted"
					duration={1500}
					position="bottom"
				/>
				<IonModal
					breakpoints={[0, 0.5, 0.8]}
					initialBreakpoint={0.5}
					onDidDismiss={() => setSelectedUser(null)}
					ref={modal}
					isOpen={selectedUser !== null}>
					<IonHeader>
						<IonToolbar color="light">
							<IonTitle>
								{selectedUser?.name.first} {selectedUser?.name.last}
							</IonTitle>
						</IonToolbar>
						<IonToolbar color="light">
							<IonSegment
								value={activeSegment}
								onIonChange={e => setActiveSegment(e.detail.value)}>
								<IonSegmentButton value="details">Details</IonSegmentButton>
								<IonSegmentButton value="calendar">Calendar</IonSegmentButton>
							</IonSegment>
						</IonToolbar>
					</IonHeader>{' '}
					<IonContent className="ion-padding">
						{activeSegment === 'details' && (
							<div style={{ textAlign: 'center' }}>
								<h2>Details Segment</h2>
								<p>This is the details segment content.</p>
							</div>
						)}
						{activeSegment === 'calendar' && (
							<div style={{ textAlign: 'center' }}>
								<h2>Calendar Segment</h2>
								<IonDatetime></IonDatetime>
							</div>
						)}
					</IonContent>
					<IonContent className="ion-padding">
						{selectedUser && <div style={{ textAlign: 'center' }}></div>}
						{selectedUser && (
							<>
								<IonAvatar
									style={{
										width: '150px',
										height: '150px',
										margin: '0 auto',
									}}>
									<img
										src={selectedUser.picture.thumbnail}
										alt="avatar"
									/>
								</IonAvatar>
								<h2>
									{selectedUser.name.first} {selectedUser.name.last}
								</h2>
								<p>{selectedUser.email}</p>
								<IonButton
									onClick={() => {
										modal.current?.dismiss();
										setSelectedUser(null);
									}}
									color="success">
									Close
								</IonButton>
							</>
						)}
					</IonContent>
				</IonModal>
				<IonModal
					ref={cardModal}
					trigger="card-modal"
					presentingElement={presentingElement}
					breakpoints={[0, 0.5, 0.8]}
					initialBreakpoint={0.8}>
					<IonHeader>
						<IonToolbar color="success">
							<IonButton
								slot="start"
								onClick={() => cardModal.current?.dismiss()}>
								Close
							</IonButton>
							<IonTitle>Card Details</IonTitle>
						</IonToolbar>
					</IonHeader>
				</IonModal>

				<IonFab
					vertical="bottom"
					horizontal="end"
					slot="fixed">
					<IonFabButton
						id="card-modal"
						color="success">
						<IonIcon icon={addOutline} />
					</IonFabButton>
				</IonFab>
			</IonContent>
		</IonPage>
	);
};

export default List;
