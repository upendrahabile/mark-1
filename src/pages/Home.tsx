import { useEffect, useState } from 'react';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonNote,
  IonPage,
  IonText,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { Device, DeviceInfo } from '@capacitor/device';

const Home: React.FC = () => {
  const [count, setCount] = useState<number>(0);
  const [inputText, setInputText] = useState<string>('');
  const [submittedText, setSubmittedText] = useState<string>('');
  const [deviceInfo, setDeviceInfo] = useState<DeviceInfo | null>(null);
  const [deviceError, setDeviceError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    Device.getInfo()
      .then((info) => {
        if (mounted) {
          setDeviceInfo(info);
        }
      })
      .catch((err: unknown) => {
        if (mounted) {
          setDeviceError(
            err instanceof Error ? err.message : 'Unable to read device info'
          );
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputText.trim();
    if (trimmed) {
      setSubmittedText(trimmed);
      setInputText('');
    }
  };

  return (
    <IonPage>
      <IonHeader translucent>
        <IonToolbar>
          <IonTitle>CounterApp</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">CounterApp</IonTitle>
          </IonToolbar>
        </IonHeader>

        <div className="app-container">
          {/* Counter Section */}
          <IonCard>
            <IonCardHeader>
              <IonCardSubtitle>Interactive Demo</IonCardSubtitle>
              <IonCardTitle>Counter</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <div className="counter-value" aria-live="polite">
                {count}
              </div>
              <div className="button-row">
                <IonButton
                  expand="block"
                  onClick={() => setCount((prev) => prev + 1)}
                >
                  Increment
                </IonButton>
                <IonButton
                  expand="block"
                  fill="outline"
                  color="medium"
                  onClick={() => setCount(0)}
                  disabled={count === 0}
                >
                  Reset
                </IonButton>
              </div>
            </IonCardContent>
          </IonCard>

          {/* Text Input Section */}
          <IonCard>
            <IonCardHeader>
              <IonCardSubtitle>Form Input</IonCardSubtitle>
              <IonCardTitle>Message</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <form onSubmit={handleSubmit}>
                <IonItem lines="none" className="input-item">
                  <IonInput
                    label="Enter text"
                    labelPlacement="floating"
                    fill="outline"
                    placeholder="Type something..."
                    value={inputText}
                    clearInput
                    onIonInput={(e) => setInputText(String(e.detail.value ?? ''))}
                  />
                </IonItem>
                <IonButton
                  type="submit"
                  expand="block"
                  className="ion-margin-top"
                  disabled={!inputText.trim()}
                >
                  Submit
                </IonButton>
              </form>

              {submittedText && (
                <div className="submitted-box">
                  <IonText color="primary">
                    <strong>Submitted:</strong> {submittedText}
                  </IonText>
                </div>
              )}
            </IonCardContent>
          </IonCard>

          {/* Device Info Section */}
          <IonCard>
            <IonCardHeader>
              <IonCardSubtitle>@capacitor/device</IonCardSubtitle>
              <IonCardTitle>Device Information</IonCardTitle>
            </IonCardHeader>
            <IonCardContent className="ion-no-padding">
              {deviceError ? (
                <div className="ion-padding">
                  <IonText color="danger">{deviceError}</IonText>
                </div>
              ) : deviceInfo ? (
                <IonList lines="inset">
                  <IonItem>
                    <IonLabel>Platform</IonLabel>
                    <IonNote slot="end">{deviceInfo.platform}</IonNote>
                  </IonItem>
                  <IonItem>
                    <IonLabel>Model</IonLabel>
                    <IonNote slot="end">{deviceInfo.model}</IonNote>
                  </IonItem>
                  <IonItem>
                    <IonLabel>Operating System</IonLabel>
                    <IonNote slot="end">
                      {deviceInfo.operatingSystem} {deviceInfo.osVersion}
                    </IonNote>
                  </IonItem>
                  <IonItem>
                    <IonLabel>Manufacturer</IonLabel>
                    <IonNote slot="end">{deviceInfo.manufacturer}</IonNote>
                  </IonItem>
                  <IonItem lines="none">
                    <IonLabel>Simulator / Virtual</IonLabel>
                    <IonNote slot="end">
                      {deviceInfo.isVirtual ? 'Yes' : 'No'}
                    </IonNote>
                  </IonItem>
                </IonList>
              ) : (
                <div className="ion-padding">
                  <IonText color="medium">Loading device info...</IonText>
                </div>
              )}
            </IonCardContent>
          </IonCard>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Home;
