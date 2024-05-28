#include <Wire.h>
#include <BH1750.h>
#include <SHT31.h>
#include <PubSubClient.h>
#include <ESP8266WiFi.h>
#include <LiquidCrystal_I2C.h>

// Wifi information
#define WIFI_SSID "Feel Coffee &Tea Express 1"
#define WIFI_PASSWORD "giaohangmienphi"
// #define WIFI_SSID "OPPO F11"
// #define WIFI_PASSWORD "12345612"

// Thingsboard device information
#define DEVICE_TOKEN "nf3L8m65CPhsSnQ6Erbc"
#define TELEMETRY_TOPIC "v1/devices/me/telemetry"

// Debug mode
// #define DEBUG_MODE
#define DEBUG_MODE

// SHT31 - Temperature & Humidity sensor 
SHT31 tempHumidMeter;  //  use default address and Wire
uint32_t tempHumidMeterConnectFails = 0;

// BH1750 - Light sensor
BH1750 lightMeter;

// Wifi connection with MQTT
WiFiClient wifiClient;
PubSubClient mqttClient(wifiClient);
int wifiStatus = WL_IDLE_STATUS;
char thingsboardServer[] = "demo.thingsboard.io";

LiquidCrystal_I2C lcd(0x27,16,2);  // set the LCD address to 0x27 for a 16 chars and 2 line display

void setup() {
  #ifdef DEBUG_MODE
  Serial.begin(115200);
  #endif

  // Initilize sensors
  Wire.begin();
  Wire.setClock(100000);
  tempHumidMeter.begin();
  lightMeter.begin();

  // Initialize wifi
  InitWiFi();
  mqttClient.setServer(thingsboardServer, 1883);

  // Initialize LCD
  lcd.init();     
  lcd.backlight();  
}

void loop() {
  if (!mqttClient.connected()) {
    reconnect();
  }
  mqttPublish();
  
  mqttClient.loop(); // regularly called to maintain the connection
}

void mqttPublish() {
  char thingsboard_data[100];
  float lux = lightMeter.readLightLevel();

  if (tempHumidMeter.isConnected()) {
    tempHumidMeter.read();
    float temp = tempHumidMeter.getTemperature();
    float humid = tempHumidMeter.getHumidity();
    sprintf(thingsboard_data, "{temperature: %f, humidity: %f, light: %f}", temp, humid, lux);
    #ifdef DEBUG_MODE
    Serial.println(thingsboard_data);
    #endif
    mqttClient.publish(TELEMETRY_TOPIC, thingsboard_data);

    // LCD display
<<<<<<< HEAD
    char temp_str[16];
    sprintf(temp_str, "t:%3.1fC", temp);
    lcd.setCursor(0, 0);
    lcd.print(temp_str);

    char lux_str[16];
    sprintf(lux_str, "l:%6.2f", lux);
    lcd.setCursor(7, 0);
    lcd.print(lux_str);

    char humid_str[16];
    sprintf(humid_str, "h: %3.1f", humid);

    lcd.setCursor(0, 1);
    lcd.print(humid_str);
    lcd.print(" %");
=======
    lcd.clear();
    char temp_str[16];
    sprintf(temp_str, "t=%3.1f", temp);
    lcd.setCursor(0, 0);
    lcd.print(temp_str);
    lcd.print((char)223); // ° symbol
    lcd.print("C");

    char humid_str[16];
    sprintf(humid_str, "h=%3.1f%%", humid);
    lcd.setCursor(9, 0);
    lcd.print(humid_str);
    char lux_str[16];
    sprintf(lux_str, "l=%6.2f lux", lux);
    lcd.setCursor(0, 1);
    lcd.print(lux_str);

>>>>>>> 43fe54a72f4dba279f705a860cebd36699fcdb99
  } else {
    tempHumidMeterConnectFails++;
    #ifdef DEBUG_MODE
    Serial.print(millis());
    Serial.print("\tNot connected:\t");
    Serial.print(tempHumidMeterConnectFails);
    #endif
    tempHumidMeter.reset();
  }

  delay(2000);
}

void InitWiFi() {
  WiFi.disconnect();
  #ifdef DEBUG_MODE
  Serial.println("Connecting to AP ...");
  #endif
  // attempt to connect to WiFi network
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    #ifdef DEBUG_MODE
    Serial.print(".");
    #endif
  }
  #ifdef DEBUG_MODE
  Serial.println("Connected to AP");
  #endif
}


void reconnect() {
  // Loop until we're reconnected
  while (!mqttClient.connected()) {
    wifiStatus = WiFi.status();

    if (wifiStatus != WL_CONNECTED) {
      WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
      while (WiFi.status() != WL_CONNECTED) {
        delay(500);
        #ifdef DEBUG_MODE
        Serial.print(".");
        #endif
      }
      #ifdef DEBUG_MODE
      Serial.println("Connected to AP");
      #endif
    }

    #ifdef DEBUG_MODE
    Serial.print("Connecting to ThingsBoard node ...");
    #endif
    // Attempt to connect (clientId, username, password)
    if (mqttClient.connect("ESP8266 Device", DEVICE_TOKEN, NULL)) {
      #ifdef DEBUG_MODE
      Serial.println("[DONE]");
      #endif
    } else {
      #ifdef DEBUG_MODE
      Serial.print("[FAILED] [ error code = ");
      Serial.print(mqttClient.state());
      Serial.println(" : retrying in 5 seconds]");
      #endif
      delay(5000);
    }

  }
}