import {
	IonContent,
	IonHeader,
	IonIcon,
	IonItem,
	IonMenu,
	IonMenuToggle,
	IonPage,
	IonRouterOutlet,
	IonSplitPane,
	IonTitle,
	IonToolbar,
} from '@ionic/react';
import React from 'react';
import { Redirect, Route } from 'react-router';
import List from './List';
import Settings from './Settings';
import { homeOutline, logOutOutline, settingsOutline } from 'ionicons/icons';

const Menu: React.FC = () => {
	const paths = [
		{ name: 'Home', url: '/app/list', icon: homeOutline },
		{ name: 'Settings', url: '/app/settings', icon: settingsOutline },
	];
	return (
		<IonPage>
			<IonSplitPane contentId="main">
				<IonMenu contentId="main">
					<IonHeader>
						<IonToolbar color={'secondary'}>
							<IonTitle>Menu</IonTitle>
						</IonToolbar>
					</IonHeader>
					<IonContent className="ion-padding">
						{paths.map((path, index) => (
							<IonMenuToggle
								key={index}
								autoHide={false}>
								<IonItem
									routerLink={path.url}
									routerDirection="none">
									{path.name}
									<IonIcon
										icon={path.icon}
										slot="start"></IonIcon>
								</IonItem>
							</IonMenuToggle>
						))}
						<IonMenuToggle autoHide={false}>
							<IonItem
								routerLink="/"
								routerDirection="root">
								Logout
								<IonIcon
									icon={logOutOutline}
									slot="start"></IonIcon>
							</IonItem>
						</IonMenuToggle>
					</IonContent>
				</IonMenu>
				<IonRouterOutlet id="main">
					<Route
						exact
						path="/app/list"
						component={List}
					/>
					<Route
						path="/app/settings"
						component={Settings}
					/>
					<Route
						exact
						path="/app">
						<Redirect to="/app/list" />
					</Route>
				</IonRouterOutlet>
			</IonSplitPane>
		</IonPage>
	);
};

export default Menu;
