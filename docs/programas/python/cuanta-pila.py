from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

pila = robot.battery
robot.pantalla(NEGRO)
robot.texto(f"{pila} %", tam=7)
robot.espera(2)
robot.imagen("asleep" if pila < 30 else "happy")
