from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

ciudades = {"HUELVA": (33, 121), "SEVILLA": (80, 112), "CADIZ": (65, 165), "MALAGA": (158, 153),
            "CORDOBA": (140, 82), "JAEN": (189, 89), "GRANADA": (199, 125), "ALMERIA": (254, 146)}

while True:
    input("Intro para viajar a una ciudad sorpresa")
    nombre = random.choice(list(ciudades))
    x, y = ciudades[nombre]
    robot.ve_a(x, y, 45)
    input("Intro para ver la respuesta")
    robot.pantalla(VERDE)
    robot.texto(nombre)
