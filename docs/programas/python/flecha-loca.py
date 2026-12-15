from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

tiempo = random.randint(1500, 4000)
robot.izquierda(tiempo, 45)
robot.izquierda(500, 20)
robot.imagen("surprised")
robot.nota(84, 300)
